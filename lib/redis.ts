import { createClient } from "redis";

const REDIS_RETRY_COOLDOWN_MS = 30_000;

let redisClient: ReturnType<typeof createClient> | null = null;
let redisRetryAfter = 0;

export async function getRedisClient(): Promise<ReturnType<typeof createClient> | null> {
  if (redisClient !== null && !redisClient.isOpen) {
    redisClient = null;
  }

  if (redisClient === null && Date.now() >= redisRetryAfter) {
    const client = createClient({
      url: process.env.REDIS_URL,
      socket: {
        reconnectStrategy: (retries) => (retries < 2 ? 200 : false),
      },
    });
    client.on("error", (error) => {
      console.warn("Redis client error:", error instanceof Error ? error.message : String(error));
    });

    redisClient = client;
    try {
      await client.connect();
    } catch (error) {
      console.warn("Redis connection failed:", error instanceof Error ? error.message : String(error));
      if (client.isOpen) client.destroy();
      if (redisClient === client) redisClient = null;
      redisRetryAfter = Date.now() + REDIS_RETRY_COOLDOWN_MS;
    }
  }

  return redisClient;
}

export async function isRedisAvailable(): Promise<boolean> {
  if (process.env.REDIS_URL === undefined || process.env.REDIS_URL === '') return false;

  try {
    const client = await getRedisClient();
    if (client === null) return false;
    await client.ping();
    return true;
  } catch (error) {
    console.warn("Redis not available:", error instanceof Error ? error.message : String(error));
    return false;
  }
}
