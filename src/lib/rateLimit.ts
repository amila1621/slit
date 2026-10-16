// Lightweight in-memory per-key rate limiter.
//
// This is a single-process, best-effort limiter — it resets on server
// restart and does NOT share state across multiple instances/processes.
// That's an acceptable tradeoff for protecting a public contact form from
// casual abuse; it is not meant to be a bulletproof DDoS defense.

interface RateLimitEntry {
  count: number;
  resetAt: number;
  limit: number;
}

const store = new Map<string, RateLimitEntry>();

// Upper bound on tracked keys so a flood of distinct keys cannot grow memory without limit.
const MAX_ENTRIES = 10_000;

/**
 * Frees space when the store is full. Expired entries go first, then the oldest
 * entries that are not blocking anyone. Blocked entries are never evicted, so
 * flooding new keys cannot lift an existing block.
 */
function makeRoom(now: number) {
  for (const [key, entry] of store) {
    if (now >= entry.resetAt) store.delete(key);
  }
  for (const [key, entry] of store) {
    if (store.size < MAX_ENTRIES) break;
    if (entry.count < entry.limit) store.delete(key);
  }
}

function normalizeIpv4(ip: string): string | null {
  const octets = ip.split('.');
  if (octets.length !== 4) return null;
  const numbers = octets.map((octet) => (/^\d{1,3}$/.test(octet) ? Number(octet) : NaN));
  return numbers.every((n) => n <= 255) ? numbers.join('.') : null;
}

/**
 * IPv6 clients usually control a whole /64 (billions of addresses), so the /64
 * prefix is the rate-limit identity, e.g. '2001:db8:0:1::/64'.
 */
function ipv6Prefix64(ip: string): string | null {
  const mapped = ip.match(/^::ffff:(\d{1,3}(?:\.\d{1,3}){3})$/i);
  if (mapped) return normalizeIpv4(mapped[1]);

  const halves = ip.toLowerCase().split('::');
  if (halves.length > 2) return null;
  const head = halves[0] ? halves[0].split(':') : [];
  const tail = halves.length === 2 && halves[1] ? halves[1].split(':') : [];
  const missing = 8 - head.length - tail.length;
  if (halves.length === 1 ? missing !== 0 : missing < 1) return null;

  const groups = [...head, ...Array<string>(halves.length === 2 ? missing : 0).fill('0'), ...tail];
  if (!groups.every((group) => /^[0-9a-f]{1,4}$/.test(group))) return null;
  return `${groups.slice(0, 4).map((group) => parseInt(group, 16).toString(16)).join(':')}::/64`;
}

/**
 * Client identity for rate limiting. Production runs behind nginx with
 * `proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for`, which appends the
 * real peer address as the LAST entry. Earlier entries are client-supplied and
 * must not be trusted, so only the right-most one is used. IPv4 addresses are used
 * as-is; IPv6 addresses are grouped by /64.
 */
export function getClientIp(request: Request): string {
  const lastHop = request.headers.get('x-forwarded-for')?.split(',').pop()?.trim() ?? '';
  const key = lastHop.includes(':') ? ipv6Prefix64(lastHop) : normalizeIpv4(lastHop);
  return key ?? 'unknown';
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

  if (!store.has(key) && store.size >= MAX_ENTRIES) {
    makeRoom(now);
    // Every tracked client is currently blocked. Let this new client through untracked
    // rather than pooling all new visitors into one bucket that an attacker could exhaust.
    // (Anyone able to fill the store already controls enough addresses to sidestep per-IP limits.)
    if (store.size >= MAX_ENTRIES) return true;
  }

  const entry = store.get(key);

  if (!entry || now >= entry.resetAt) {
    // No entry yet, or the previous window has expired — start a new window.
    store.set(key, { count: 1, resetAt: now + windowMs, limit });
    return true;
  }

  if (entry.count >= limit) {
    return false;
  }

  entry.count += 1;
  return true;
}
