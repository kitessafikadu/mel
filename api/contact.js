// Vercel function: forwards the contact form to Google Apps Script and
// reports whether it was accepted. Set CONTACT_SCRIPT_URL to override.
const DEFAULT_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxL0XvqW07frgZdfF1bcQ1xVU7OLme3ZCie4h-TW9-sqz1pU2w-DTCR34az9z5fOoH8Pw/exec";

const FIELDS = { "Full Name": 200, "Email Address": 200, Subject: 200, Message: 5000 };

export default {
  async fetch(request) {
    if (request.method !== "POST") return Response.json({ ok: false }, { status: 405 });

    const input = new URLSearchParams(await request.text());
    if (input.get("website")) return Response.json({ ok: true }); // spam trap

    const output = new URLSearchParams();
    for (const [name, max] of Object.entries(FIELDS)) {
      const value = (input.get(name) ?? "").trim();
      if (!value || value.length > max) return Response.json({ ok: false }, { status: 400 });
      // Stop spreadsheet formula injection.
      output.set(name, /^[=+\-@]/.test(value) ? `'${value}` : value);
    }

    try {
      const upstream = await fetch(process.env.CONTACT_SCRIPT_URL || DEFAULT_SCRIPT_URL, {
        method: "POST",
        body: output,
        signal: AbortSignal.timeout(9000),
      });
      const text = await upstream.text();
      // Apps Script error pages are HTML; script-level errors are usually JSON.
      const failed =
        !upstream.ok || /^\s*</.test(text) || /"result"\s*:\s*"error"/.test(text);
      if (failed) throw new Error(`Apps Script rejected the request (${upstream.status})`);
      return Response.json({ ok: true });
    } catch (error) {
      console.error(error);
      return Response.json({ ok: false }, { status: 502 });
    }
  },
};
