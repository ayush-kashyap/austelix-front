import { EMAIL, SITE_URL } from "@/data/site";

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

/** Everything a visitor types is escaped before it goes into an email. */
function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => ESCAPES[char]);
}

function layout(content) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="color-scheme" content="light" />
</head>
<body style="margin:0;padding:0;background-color:#f7f7f7;font-family:Arial,Helvetica,sans-serif;color:#111111;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f7f7f7;">
<tr><td align="center" style="padding:40px 15px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background-color:#ffffff;border:1px solid #dcdcdc;border-radius:12px;">
<tr><td style="padding:28px 36px;border-bottom:3px solid #c70a0e;">
<img src="${SITE_URL}/logo-transparent.png" alt="" width="66" style="display:inline-block;vertical-align:middle;border:0;" />
<span style="display:inline-block;vertical-align:middle;margin-left:10px;font-size:24px;font-weight:800;">Austelix</span>
</td></tr>
<tr><td style="padding:36px;font-size:16px;line-height:1.7;">
${content}
</td></tr>
<tr><td style="padding:22px 36px;border-top:1px solid #dcdcdc;font-size:13px;line-height:1.6;color:#666666;">
Austelix. Intelligent Core, Powerful Brands.
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}

function detailRow(label, value) {
  return `<tr>
<td style="padding:6px 16px 6px 0;font-size:14px;color:#666666;vertical-align:top;white-space:nowrap;">${label}</td>
<td style="padding:6px 0;font-size:15px;font-weight:600;word-break:break-word;">${escapeHtml(value)}</td>
</tr>`;
}

/** Tells the team about a new enquiry. Replying goes to the visitor. */
export function enquiryEmail({ name, email, company, subject, description }) {
  const details = [
    ["Name", name],
    ["Email", email],
    ["Company", company],
    ["About", subject],
  ].filter(([, value]) => value);

  return {
    to: EMAIL,
    replyTo: { name, address: email },
    subject: `${subject} | ${name}`,
    text: `${details.map(([label, value]) => `${label}: ${value}`).join("\n")}\n\n${description}`,
    html: layout(`<h1 style="margin:0 0 18px;font-size:22px;">New message from the website</h1>
<table role="presentation" cellpadding="0" cellspacing="0" border="0">
${details.map(([label, value]) => detailRow(label, value)).join("\n")}
</table>
<div style="margin-top:24px;padding:18px 20px;background-color:#f7f7f7;border-radius:8px;white-space:pre-line;word-break:break-word;">${escapeHtml(description)}</div>`),
  };
}

/**
 * Thanks the visitor. The address is unconfirmed, so nothing they typed is
 * repeated here except a plain name; otherwise the form could carry spam.
 */
export function confirmationEmail({ name, email }) {
  const isPlainName = name.length <= 60 && !/[/:@<>\d]|\.\S/.test(name);
  const greeting = isPlainName ? `Hi ${name},` : "Hi,";

  return {
    to: { name: isPlainName ? name : "", address: email },
    replyTo: EMAIL,
    subject: "Thank you for contacting Austelix",
    text: `${greeting}

Thank you for reaching out to Austelix. We have received your message and will get back to you within one to two business days.

If it is time-sensitive, just reply to this email and let us know.

Best regards,
Team Austelix`,
    html: layout(`<p style="margin:0 0 18px;">${escapeHtml(greeting)}</p>
<p style="margin:0 0 18px;">Thank you for reaching out to Austelix. We have received your message and will get back to you within <strong>one to two business days</strong>.</p>
<p style="margin:0 0 18px;">If it is time-sensitive, just reply to this email and let us know.</p>
<p style="margin:0;">Best regards,<br /><strong>Team Austelix</strong></p>`),
  };
}
