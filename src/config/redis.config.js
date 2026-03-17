import IORedis from 'ioredis';
import { serverConfig } from './index.js';

// Create the Redis client with options compatible with BullMQ
export const redisClient = new IORedis(serverConfig.redis_server_url, {
  maxRetriesPerRequest: null, // This is the critical fix
});

redisClient.on("connect", () => {
  console.log("✅ Redis connected");
});

redisClient.on("error", (err) => {
  console.error("❌ Redis error:", err);
});