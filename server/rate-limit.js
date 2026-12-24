// shortcut: counts live in one server instance, add a Vercel Firewall rule if spam gets through.
const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;
const hits = new Map();
let windowStart = 0;

export function isRateLimited(ip) {
  const now = Date.now();
  if (now - windowStart > WINDOW_MS) {
    hits.clear();
    windowStart = now;
  }
  const count = (hits.get(ip) ?? 0) + 1;
  hits.set(ip, count);
  return count > LIMIT;
}
