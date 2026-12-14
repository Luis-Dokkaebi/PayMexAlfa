/**
 * Best-effort in-memory sliding window limiter. On serverless it is per-instance,
 * which still blunts naive scripted floods; database constraints are the hard limit.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const MAX_TRACKED_KEYS = 5000;

const hits = new Map<string, readonly number[]>();

export function isRateLimited(key: string, now: number = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((timestamp) => now - timestamp < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }
  if (hits.size >= MAX_TRACKED_KEYS && !hits.has(key)) {
    const oldestKey = hits.keys().next().value;
    if (oldestKey !== undefined) hits.delete(oldestKey);
  }
  hits.set(key, [...recent, now]);
  return false;
}

export function resetRateLimit(): void {
  hits.clear();
}
