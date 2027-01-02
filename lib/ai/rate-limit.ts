import { getRedisClient, isRedisAvailable } from "@/lib/redis";

const userRateLimit = new Map<string, { count: number; resetTime: number }>();
const contactRateLimit = new Map<string, { count: number; resetTime: number }>();
const MAX_REQUESTS_PER_MINUTE = 10;
const MAX_CONTACT_SUBMISSIONS = 5;
const CONTACT_WINDOW_MS = 24 * 60 * 60 * 1000;
const MAX_TRACKED_IPS = 10_000; // public traffic feeds these maps, so bound them

function evictExpired(map: Map<string, { count: number; resetTime: number }>, now: number): void {
  for (const [key, entry] of map) {
    if (entry.resetTime <= now) map.delete(key);
  }
}

function checkMemoryWindow(
  map: Map<string, { count: number; resetTime: number }>,
  ip: string,
  maxCount: number,
  windowMs: number,
  error: string
): { allowed: boolean; error?: string } {
  const now = Date.now();

  if (!map.has(ip) && map.size >= MAX_TRACKED_IPS) {
    evictExpired(map, now);
    // Keep active counters intact; evicting them would let existing clients bypass their limit.
    if (map.size >= MAX_TRACKED_IPS) {
      return { allowed: false, error };
    }
  }

  const current = map.get(ip) || { count: 0, resetTime: now + windowMs };

  if (current.resetTime <= now) {
    map.set(ip, { count: 1, resetTime: now + windowMs });
    return { allowed: true };
  }
  if (current.count >= maxCount) {
    return { allowed: false, error };
  }
  map.set(ip, { ...current, count: current.count + 1 });
  return { allowed: true };
}

async function incrementRedisCounter(key: string, windowSeconds: number): Promise<number | null> {
  if (!(await isRedisAvailable())) return null;

  try {
    const client = await getRedisClient();
    if (!client) return null;
    const count = await client.incr(key);
    if (count === 1) {
      await client.expire(key, windowSeconds);
    }
    return count;
  } catch (error) {
    console.warn("Redis rate limit failed:", error instanceof Error ? error.message : String(error));
    return null;
  }
}

export async function checkRateLimit(ip: string): Promise<{ allowed: boolean; error?: string }> {
  const redisCount = await incrementRedisCounter(`rl:chat:${ip}`, 60);
  if (redisCount !== null) {
    if (redisCount > MAX_REQUESTS_PER_MINUTE) {
      return { allowed: false, error: "Rate limit exceeded. Please try again later." };
    }
    return { allowed: true };
  }
  return checkMemoryWindow(
    userRateLimit,
    ip,
    MAX_REQUESTS_PER_MINUTE,
    60_000,
    "Rate limit exceeded. Please try again later."
  );
}

export async function checkContactRateLimit(ip: string): Promise<{ allowed: boolean; error?: string }> {
  const redisCount = await incrementRedisCounter(`rl:contact:${ip}`, 24 * 60 * 60);
  if (redisCount !== null) {
    if (redisCount > MAX_CONTACT_SUBMISSIONS) {
      return {
        allowed: false,
        error: "Too many submissions. Please try again later, or email ayahos.dev@gmail.com directly.",
      };
    }
    return { allowed: true };
  }
  return checkMemoryWindow(
    contactRateLimit,
    ip,
    MAX_CONTACT_SUBMISSIONS,
    CONTACT_WINDOW_MS,
    "Too many submissions. Please try again later, or email ayahos.dev@gmail.com directly."
  );
}

export function getRateLimitConfig(): { maxRequestsPerMinute: number; } {
  return {
    maxRequestsPerMinute: MAX_REQUESTS_PER_MINUTE,
  };
}
