import { Redis } from "@upstash/redis";

export type ViewMode = "redis" | "memory";

export interface ViewCount {
  views: number;
  mode: ViewMode;
}

const globalViews = globalThis as typeof globalThis & {
  __postViewMemoryStore?: Map<string, number>;
  __postViewRedisClient?: Redis;
};

function memoryStore(): Map<string, number> {
  globalViews.__postViewMemoryStore ??= new Map<string, number>();
  return globalViews.__postViewMemoryStore;
}

function redisKey(slug: string): string {
  return `views:${slug}`;
}

function getRedis(): Redis | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL?.trim() ||
    process.env.KV_REST_API_URL?.trim();
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN?.trim() ||
    process.env.KV_REST_API_TOKEN?.trim();
  if (!url || !token) return null;

  if (!globalViews.__postViewRedisClient) {
    globalViews.__postViewRedisClient = new Redis({ url, token });
  }
  return globalViews.__postViewRedisClient;
}

export async function getPostViews(slug: string): Promise<ViewCount> {
  const redis = getRedis();
  if (redis) {
    try {
      const views = Number(await redis.get<number | string>(redisKey(slug)) ?? 0);
      if (Number.isFinite(views)) {
        memoryStore().set(slug, views);
        return { views, mode: "redis" };
      }
    } catch {
      // Redis unavailable; fall through to the in-memory fallback.
    }
  }

  // ponytail: per-process memory fallback; set Upstash env vars for shared counts.
  return { views: memoryStore().get(slug) ?? 0, mode: "memory" };
}

export async function incrementPostViews(slug: string): Promise<ViewCount> {
  const redis = getRedis();
  if (redis) {
    try {
      const views = Number(await redis.incr(redisKey(slug)));
      if (Number.isFinite(views)) {
        memoryStore().set(slug, views);
        return { views, mode: "redis" };
      }
    } catch {
      // Redis unavailable; fall through to the in-memory fallback.
    }
  }

  const memory = memoryStore();
  const views = (memory.get(slug) ?? 0) + 1;
  memory.set(slug, views);
  return { views, mode: "memory" };
}
