import { cookies } from "next/headers";
import { confirmationEmail, enquiryEmail } from "@/lib/contact-emails";
import { sendMail } from "@/lib/mailer";

const EMAIL_PATTERN = /^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\]+$/;
const MAX_LENGTH = { name: 100, email: 254, company: 150, subject: 100, description: 5000 };

// Slows down repeat senders. Kept in memory, so each server instance counts
// separately and a restart clears it.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_DEVICE = 5;
// Devices on one Wi-Fi share an IP address, so this only stops floods from
// senders that drop the device cookie. Keep it well above MAX_PER_DEVICE.
const MAX_PER_NETWORK = 50;
const DEVICE_COOKIE = "ax_contact";
const UUID_PATTERN = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
const recentSends = new Map();

function isRateLimited(deviceId, ip) {
  const now = Date.now();
  for (const [key, times] of recentSends) {
    if (now - times.at(-1) >= WINDOW_MS) recentSends.delete(key);
  }

  const counters = [
    { key: `device:${deviceId}`, max: MAX_PER_DEVICE },
    { key: `network:${ip}`, max: MAX_PER_NETWORK },
  ].map(({ key, max }) => ({
    key,
    max,
    recent: (recentSends.get(key) ?? []).filter((time) => now - time < WINDOW_MS),
  }));

  // Blocked attempts are not counted, on either counter
  if (counters.some(({ recent, max }) => recent.length >= max)) return true;
  for (const { key, recent } of counters) recentSends.set(key, [...recent, now]);
  return false;
}

/** The random id this browser was given on an earlier send, or a new one. */
function readDeviceId(cookieStore) {
  const id = cookieStore.get(DEVICE_COOKIE)?.value;
  return id && UUID_PATTERN.test(id) ? id : crypto.randomUUID();
}

function reply(status, detail) {
  return Response.json({ status: status < 400, detail }, { status });
}

/** Reads the known fields as trimmed text; single-line except the message. */
function readFields(body) {
  return Object.fromEntries(
    Object.keys(MAX_LENGTH).map((key) => {
      const text = typeof body?.[key] === "string" ? body[key].trim() : "";
      return [key, key === "description" ? text : text.replace(/\s+/g, " ")];
    })
  );
}

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const fields = readFields(body);

  if (!fields.name || !fields.description || !EMAIL_PATTERN.test(fields.email)) {
    return reply(400, "Please fill in your name, a valid email, and a message.");
  }
  if (Object.entries(MAX_LENGTH).some(([key, max]) => fields[key].length > max)) {
    return reply(400, "That message is too long. Please shorten it and try again.");
  }

  // Hidden field that only bots fill in: accept quietly, send nothing
  if (body.website) return reply(200, "Mail sent");

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const cookieStore = await cookies();
  const deviceId = readDeviceId(cookieStore);
  if (isRateLimited(deviceId, ip)) {
    return reply(429, "Too many messages. Please try again in a few minutes.");
  }
  // Only needed while this send still counts, so it expires with the window
  cookieStore.set(DEVICE_COOKIE, deviceId, {
    maxAge: WINDOW_MS / 1000,
    path: "/api/contact",
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
  });

  const enquiry = { ...fields, subject: fields.subject || "General inquiry" };
  try {
    await sendMail(enquiryEmail(enquiry));
  } catch (error) {
    console.error("Contact enquiry was not sent:", error);
    return reply(502, "Failed to send message. Please try again.");
  }

  // The enquiry has arrived, so a failed thank-you must not look like an error
  try {
    await sendMail(confirmationEmail(enquiry));
  } catch (error) {
    console.error("Contact confirmation was not sent:", error);
  }

  return reply(200, "Mail sent");
}
