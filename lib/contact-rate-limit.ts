import { contactRateLimit } from "@/lib/contact-config";

export interface ContactRateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  retryAfterSeconds: number;
}

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

export interface ContactRateLimiterOptions {
  maxEntries?: number;
  maxRequests?: number;
  windowMs?: number;
}

export function createContactRateLimiter(
  options: ContactRateLimiterOptions = {},
) {
  const maxRequests = options.maxRequests ?? contactRateLimit.maxRequests;
  const windowMs = options.windowMs ?? contactRateLimit.windowMs;
  const maxEntries = options.maxEntries ?? 10_000;
  const buckets = new Map<string, RateLimitBucket>();
  let lastCleanupAt = 0;

  const removeExpired = (now: number) => {
    for (const [key, bucket] of buckets) {
      if (bucket.resetAt <= now) buckets.delete(key);
    }
  };

  const pruneOldest = () => {
    let oldestKey: string | undefined;
    let oldestResetAt = Number.POSITIVE_INFINITY;

    for (const [key, bucket] of buckets) {
      if (bucket.resetAt < oldestResetAt) {
        oldestKey = key;
        oldestResetAt = bucket.resetAt;
      }
    }

    if (oldestKey) buckets.delete(oldestKey);
  };

  return {
    check(key: string, now = Date.now()): ContactRateLimitResult {
      if (now - lastCleanupAt >= windowMs) {
        removeExpired(now);
        lastCleanupAt = now;
      }

      let bucket = buckets.get(key);
      if (!bucket || bucket.resetAt <= now) {
        if (!bucket && buckets.size >= maxEntries) pruneOldest();
        bucket = { count: 0, resetAt: now + windowMs };
        buckets.set(key, bucket);
      }

      if (bucket.count >= maxRequests) {
        return {
          allowed: false,
          limit: maxRequests,
          remaining: 0,
          retryAfterSeconds: Math.max(
            1,
            Math.ceil((bucket.resetAt - now) / 1_000),
          ),
        };
      }

      bucket.count += 1;
      return {
        allowed: true,
        limit: maxRequests,
        remaining: Math.max(0, maxRequests - bucket.count),
        retryAfterSeconds: Math.max(
          1,
          Math.ceil((bucket.resetAt - now) / 1_000),
        ),
      };
    },

    clear() {
      buckets.clear();
      lastCleanupAt = 0;
    },

    get size() {
      return buckets.size;
    },
  };
}

export type ContactRateLimiter = ReturnType<typeof createContactRateLimiter>;
