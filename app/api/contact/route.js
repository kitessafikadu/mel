// Route handler: forwards the contact form to Google Apps Script and
// reports whether it was accepted. Requires CONTACT_SCRIPT_URL.

const FIELDS = { "Full Name": 200, "Email Address": 200, Subject: 200, Message: 5000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// shortcut: counts live in one server instance, add a Vercel Firewall rule if spam gets through.
const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;
const hits = new Map();
let windowStart = 0;

function isRateLimited(ip) {
  const now = Date.now();
  if (now - windowStart > WINDOW_MS) {
    hits.clear();
    windowStart = now;
  }
  const count = (hits.get(ip) ?? 0) + 1;
  hits.set(ip, count);
  return count > LIMIT;
}

export async function POST(request) {
  const input = new URLSearchParams(await request.text());
  if (input.get("website")) return Response.json({ ok: true }); // spam trap

  const output = new URLSearchParams();
  for (const [name, max] of Object.entries(FIELDS)) {
    const value = (input.get(name) ?? "").trim();
    if (!value || value.length > max) return Response.json({ ok: false }, { status: 400 });
    // Stop spreadsheet formula injection.
    output.set(name, /^[=+\-@]/.test(value) ? `'${value}` : value);
  }

  if (!EMAIL.test(output.get("Email Address"))) return Response.json({ ok: false }, { status: 400 });

  // Vercel sets x-real-ip itself, so visitors cannot forge it there.
  if (isRateLimited(request.headers.get("x-real-ip") ?? "unknown")) {
    return Response.json({ ok: false }, { status: 429 });
  }

  try {
    if (!process.env.CONTACT_SCRIPT_URL) throw new Error("CONTACT_SCRIPT_URL is not set");
    const upstream = await fetch(process.env.CONTACT_SCRIPT_URL, {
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
}
