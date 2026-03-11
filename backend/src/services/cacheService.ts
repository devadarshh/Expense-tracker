import redisClient from "../config/redis.js";

const CACHE_EXPIRATION = 3600; // 1 hour

export const getCachedDashboardStats = async (userId: string) => {
  try {
    const cachedData = await redisClient.get(`stats:${userId}`);
    if (cachedData) {
      return JSON.parse(cachedData);
    }
  } catch (error) {
    console.error("Redis Get Error:", error);
  }
  return null;
};

export const setCachedDashboardStats = async (userId: string, stats: any) => {
  try {
    await redisClient.setEx(
      `stats:${userId}`,
      CACHE_EXPIRATION,
      JSON.stringify(stats),
    );
  } catch (error) {
    console.error("Redis Set Error:", error);
  }
};

export const invalidateDashboardStats = async (userId: string) => {
  try {
    await redisClient.del(`stats:${userId}`);
  } catch (error) {
    console.error("Redis Del Error:", error);
  }
};
