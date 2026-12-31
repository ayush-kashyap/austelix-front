import { confirmationEmail, enquiryEmail } from "@/lib/contact-emails";
import { sendMail } from "@/lib/mailer";

const EMAIL_PATTERN = /^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\]+$/;
const MAX_LENGTH = { name: 100, email: 254, company: 150, subject: 100, description: 5000 };

// Slows down repeat senders. Kept in memory, so each server instance counts
// separately and a restart clears it.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recentByIp = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  for (const [key, times] of recentByIp) {
    if (now - times.at(-1) > WINDOW_MS) recentByIp.delete(key);
  }

  const recent = (recentByIp.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  recentByIp.set(ip, [...recent, now]);
  return false;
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
  if (isRateLimited(ip)) {
    return reply(429, "Too many messages. Please try again in a few minutes.");
  }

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
