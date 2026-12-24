const FIELDS = { "Full Name": 200, "Email Address": 200, Subject: 200, Message: 5000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Returns the cleaned fields, or null when the input is invalid.
export function parseContact(input) {
  const fields = {};
  for (const [name, max] of Object.entries(FIELDS)) {
    const value = (input.get(name) ?? "").trim();
    if (!value || value.length > max) return null;
    fields[name] = value;
  }
  return EMAIL.test(fields["Email Address"]) ? fields : null;
}

// Uses every configured channel. Throws only when none of them took the message,
// so a visitor is not asked to resend something Mel already has.
export async function saveContact(fields) {
  const channels = [];
  if (process.env.RESEND_API_KEY) channels.push(sendEmail(fields));
  if (process.env.CONTACT_SCRIPT_URL) channels.push(saveToSheet(fields));
  if (!channels.length) throw new Error("Set RESEND_API_KEY or CONTACT_SCRIPT_URL");

  const errors = (await Promise.allSettled(channels))
    .filter((result) => result.status === "rejected")
    .map((result) => result.reason);
  if (errors.length === channels.length) throw new AggregateError(errors, "Contact message was not delivered");
  errors.forEach((error) => console.error(error));
}

async function sendEmail(fields) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.RESEND_FROM || "Mel website <onboarding@resend.dev>",
      to: process.env.CONTACT_TO || "bethlehem276@gmail.com",
      reply_to: fields["Email Address"],
      subject: `Mel website: ${fields.Subject.replace(/\s+/g, " ")}`,
      text: `From: ${fields["Full Name"]} <${fields["Email Address"]}>\n\n${fields.Message}`,
    }),
    signal: AbortSignal.timeout(9000),
  });
  if (!response.ok) throw new Error(`Resend rejected the email (${response.status}): ${await response.text()}`);
}

async function saveToSheet(fields) {
  const body = new URLSearchParams();
  for (const [name, value] of Object.entries(fields)) {
    // Stop spreadsheet formula injection.
    body.set(name, /^[=+\-@]/.test(value) ? `'${value}` : value);
  }
  const upstream = await fetch(process.env.CONTACT_SCRIPT_URL, {
    method: "POST",
    body,
    signal: AbortSignal.timeout(9000),
  });
  const text = await upstream.text();
  // Apps Script error pages are HTML; script-level errors are usually JSON.
  const failed =
    !upstream.ok || /^\s*</.test(text) || /"result"\s*:\s*"error"/.test(text);
  if (failed) throw new Error(`Apps Script rejected the request (${upstream.status})`);
}
