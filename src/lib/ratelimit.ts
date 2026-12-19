/** Tiny in-memory limiter: 5 signups / 10 min / IP. Good enough per server instance; use Upstash/Redis for a global limit. */
const hits = new Map<string, { count: number; reset: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX = 5;

export function rateLimited(ip: string, now = Date.now()): boolean {
  if (hits.size > 5000) for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
  const h = hits.get(ip);
  if (!h || h.reset < now) { hits.set(ip, { count: 1, reset: now + WINDOW_MS }); return false; }
  h.count += 1;
  return h.count > MAX;
}
export const _resetRateLimit = () => hits.clear();
