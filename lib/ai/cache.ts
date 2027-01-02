// Stale-while-revalidate caching implementation
import { getRedisClient, isRedisAvailable } from "@/lib/redis";

const CACHE_TTL = 3600; // 1 hour in seconds for Redis
const STALE_WHILE_REVALIDATE_TTL = 300; // 5 minutes for stale-while-revalidate
const MAX_MEMORY_ENTRIES = 500; // public chat input feeds this cache, so bound it

// In-memory cache fallback for when Redis is not available
const memoryCache = new Map<string, { data: string; timestamp: number; ttl: number }>();

export interface CachedResponse {
  data: string | null;
  isStale: boolean;
}

function getMemoryCachedResponse(cacheKey: string): CachedResponse {
  const cached = memoryCache.get(cacheKey);
  if (!cached) {
    return { data: null, isStale: false };
  }

  const age = Date.now() - cached.timestamp;
  // Match Redis's setEx expiry instead of serving entries forever
  if (age > cached.ttl * 1000) {
    memoryCache.delete(cacheKey);
    return { data: null, isStale: false };
  }

  return { data: cached.data, isStale: age > STALE_WHILE_REVALIDATE_TTL * 1000 };
}

export async function getCachedResponse(cacheKey: string): Promise<CachedResponse> {
  const redisAvailable = await isRedisAvailable();

  if (!redisAvailable) {
    return getMemoryCachedResponse(cacheKey);
  }

  try {
    const client = await getRedisClient();
    if (client === null) {
      throw new Error('Redis client not available');
    }

    const cached = await client.get(cacheKey);
    if (cached === null || cached === '') {
      return { data: null, isStale: false };
    }

    // Check if cache is stale (older than STALE_WHILE_REVALIDATE_TTL)
    const cacheMetadata = await client.get(`${cacheKey}:meta`);
    const isStale = cacheMetadata !== null && cacheMetadata !== ''
      ? (Date.now() - Number.parseInt(cacheMetadata, 10)) > (STALE_WHILE_REVALIDATE_TTL * 1000) : true;

    return { data: cached, isStale };
  } catch (error) {
    console.warn('Redis read error, falling back to memory cache:', error);
    return getMemoryCachedResponse(cacheKey);
  }
}

export async function setCachedResponse(cacheKey: string, data: string): Promise<void> {
  const redisAvailable = await isRedisAvailable();

  if (redisAvailable) {
    try {
      const client = await getRedisClient();
      if (client !== null) {
        await client.setEx(cacheKey, CACHE_TTL, data);
        await client.setEx(`${cacheKey}:meta`, CACHE_TTL, Date.now().toString());
        return;
      }
    } catch (error) {
      console.warn('Redis write error, falling back to memory cache:', error);
    }
  }

  // Fallback to in-memory cache, evicting the oldest entry when full
  if (!memoryCache.has(cacheKey) && memoryCache.size >= MAX_MEMORY_ENTRIES) {
    const oldestKey = memoryCache.keys().next().value;
    if (oldestKey !== undefined) memoryCache.delete(oldestKey);
  }
  memoryCache.set(cacheKey, {
    data,
    timestamp: Date.now(),
    ttl: CACHE_TTL
  });

  // Clean up expired entries periodically
  if (Math.random() < 0.1) { // 10% chance to clean up
    const now = Date.now();
    for (const [key, value] of memoryCache.entries()) {
      if (now - value.timestamp > value.ttl * 1000) {
        memoryCache.delete(key);
      }
    }
  }
}

export async function refreshCacheInBackground(
  cacheKey: string,
  prompt: string,
  generateResponse: (prompt: string) => Promise<string>
): Promise<void> {
  try {
    console.debug('Starting background cache refresh');

    const freshReply = await generateResponse(prompt);

    // Update cache with fresh data
    await setCachedResponse(cacheKey, freshReply);

    console.debug('Background cache refresh completed');
  } catch (error) {
    console.error('Background cache refresh failed:', error);
    // Don't throw - this is fire-and-forget
  }
}

export async function getCacheConfig(): Promise<{
  ttl: number;
  staleWhileRevalidateTtl: number;
  redisAvailable: boolean;
}> {
  const redisAvailable = await isRedisAvailable();
  return {
    ttl: CACHE_TTL,
    staleWhileRevalidateTtl: STALE_WHILE_REVALIDATE_TTL,
    redisAvailable
  };
}