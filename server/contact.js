const FIELDS = { "Full Name": 200, "Email Address": 200, Subject: 200, Message: 5000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Returns the cleaned fields, or null when the input is invalid.
export function parseContact(input) {
  const output = new URLSearchParams();
  for (const [name, max] of Object.entries(FIELDS)) {
    const value = (input.get(name) ?? "").trim();
    if (!value || value.length > max) return null;
    // Stop spreadsheet formula injection.
    output.set(name, /^[=+\-@]/.test(value) ? `'${value}` : value);
  }
  return EMAIL.test(output.get("Email Address")) ? output : null;
}

// Forwards the fields to Google Apps Script. Throws when they were not saved.
export async function saveContact(fields) {
  if (!process.env.CONTACT_SCRIPT_URL) throw new Error("CONTACT_SCRIPT_URL is not set");
  const upstream = await fetch(process.env.CONTACT_SCRIPT_URL, {
    method: "POST",
    body: fields,
    signal: AbortSignal.timeout(9000),
  });
  const text = await upstream.text();
  // Apps Script error pages are HTML; script-level errors are usually JSON.
  const failed =
    !upstream.ok || /^\s*</.test(text) || /"result"\s*:\s*"error"/.test(text);
  if (failed) throw new Error(`Apps Script rejected the request (${upstream.status})`);
}
