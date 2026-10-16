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

// Upper bound on tracked keys so a flood of distinct keys cannot grow memory without limit.
const MAX_ENTRIES = 10_000;

function evict(now: number) {
  for (const [key, entry] of store) {
    if (now >= entry.resetAt) store.delete(key);
  }
  // Still full: drop the oldest entries (Map iterates in insertion order).
  for (const key of store.keys()) {
    if (store.size < MAX_ENTRIES) break;
    store.delete(key);
  }
}

/**
 * Client IP for rate limiting. Production runs behind nginx with
 * `proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for`, which appends the
 * real peer address as the LAST entry. Earlier entries are client-supplied and
 * must not be trusted, so only the right-most one is used.
 */
export function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get('x-forwarded-for');
  const lastHop = forwardedFor?.split(',').pop()?.trim();
  if (lastHop && /^[0-9a-fA-F.:]{2,45}$/.test(lastHop)) return lastHop;
  return 'unknown';
}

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

  if (store.size >= MAX_ENTRIES) evict(now);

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
