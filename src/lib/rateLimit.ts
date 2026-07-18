// Lightweight in-memory per-key rate limiter.
//
// This is a single-process, best-effort limiter — it resets on server
// restart and does NOT share state across multiple instances/processes.
// That's an acceptable tradeoff for protecting a public contact form from
// casual abuse; it is not meant to be a bulletproof DDoS defense.

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const store = new Map<string, RateLimitEntry>();

export interface RateLimitOptions {
  /** Maximum number of requests allowed within the window. Default: 5 */
  limit?: number;
  /** Window size in milliseconds. Default: 60_000 (60 seconds) */
  windowMs?: number;
}

/**
 * Checks (and records) a request for the given key (e.g. client IP).
 * Returns `true` if the request is within the allowed rate limit,
 * `false` if the limit has been exceeded.
 */
export function checkRateLimit(
  key: string,
  opts: RateLimitOptions = {}
): boolean {
  const limit = opts.limit ?? 5;
  const windowMs = opts.windowMs ?? 60_000;
  const now = Date.now();

  const entry = store.get(key);

  if (!entry || now >= entry.resetAt) {
    // No entry yet, or the previous window has expired — start a new window.
    store.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (entry.count >= limit) {
    return false;
  }

  entry.count += 1;
  return true;
}
