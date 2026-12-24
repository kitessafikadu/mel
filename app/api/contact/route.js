// Relative imports, because the Node test runner does not know the "@/" alias.
import { parseContact, saveContact } from "../../../server/contact.js";
import { isRateLimited } from "../../../server/rate-limit.js";

export async function POST(request) {
  const input = new URLSearchParams(await request.text());
  if (input.get("website")) return Response.json({ ok: true }); // spam trap

  const fields = parseContact(input);
  if (!fields) return Response.json({ ok: false }, { status: 400 });

  // Vercel sets x-real-ip itself, so visitors cannot forge it there.
  if (isRateLimited(request.headers.get("x-real-ip") ?? "unknown")) {
    return Response.json({ ok: false }, { status: 429 });
  }

  try {
    await saveContact(fields);
    return Response.json({ ok: true });
  } catch (error) {
    console.error(error);
    return Response.json({ ok: false }, { status: 502 });
  }
}
