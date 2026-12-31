import { createTransport } from "nodemailer";
import { EMAIL } from "@/data/site";

let transporter;

function getTransporter() {
  const { BREVO_SMTP_HOST, BREVO_SMTP_PORT, BREVO_SMTP_LOGIN, BREVO_SMTP_KEY } = process.env;
  if (!BREVO_SMTP_LOGIN || !BREVO_SMTP_KEY) {
    throw new Error("BREVO_SMTP_LOGIN and BREVO_SMTP_KEY must be set to send email.");
  }

  transporter ??= createTransport({
    host: BREVO_SMTP_HOST || "smtp-relay.brevo.com",
    port: Number(BREVO_SMTP_PORT) || 587,
    secure: false,
    requireTLS: true, // port 587 starts plain and must upgrade before login
    auth: { user: BREVO_SMTP_LOGIN, pass: BREVO_SMTP_KEY },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
  return transporter;
}

/** Sends through Brevo. The sender must be verified in the Brevo account. */
export function sendMail(message) {
  return getTransporter().sendMail({
    from: { name: "Austelix", address: EMAIL },
    ...message,
  });
}
