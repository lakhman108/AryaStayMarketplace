const redis = require('redis');
const logger = require('./logger');

let client = null;
let isConnected = false;

/**
 * Initialize Redis client
 */
const initRedis = async () => {
  if (!process.env.REDIS_URL && process.env.NODE_ENV !== 'production') {
    logger.info('Redis not configured - caching disabled');
    return;
  }

  try {
    client = redis.createClient({
      url: process.env.REDIS_URL || 'redis://localhost:6379',
      socket: {
        reconnectStrategy: (retries) => {
          if (retries > 10) {
            logger.error('Redis reconnection failed after 10 attempts');
            return new Error('Redis reconnection failed');
          }
          return retries * 100; // Exponential backoff
        }
      }
    });

    client.on('error', (err) => {
      logger.error('Redis Client Error:', err);
      isConnected = false;
    });

    client.on('connect', () => {
      logger.info('Redis Client Connected');
      isConnected = true;
    });

    await client.connect();
  } catch (error) {
    logger.error('Failed to initialize Redis:', error);
    client = null;
  }
};

/**
 * Get cached data
 * @param {string} key - Cache key
 * @returns {Promise<any>} - Cached data or null
 */
const get = async (key) => {
  if (!client || !isConnected) return null;

  try {
    const data = await client.get(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    logger.error(`Cache get error for key ${key}:`, error);
    return null;
  }
};

/**
 * Set cached data
 * @param {string} key - Cache key
 * @param {any} value - Data to cache
 * @param {number} ttl - Time to live in seconds (default: 1 hour)
 */
const set = async (key, value, ttl = 3600) => {
  if (!client || !isConnected) return;

  try {
    await client.setEx(key, ttl, JSON.stringify(value));
  } catch (error) {
    logger.error(`Cache set error for key ${key}:`, error);
  }
};

/**
 * Delete cached data
 * @param {string} key - Cache key
 */
const del = async (key) => {
  if (!client || !isConnected) return;

  try {
    await client.del(key);
  } catch (error) {
    logger.error(`Cache delete error for key ${key}:`, error);
  }
};

/**
 * Delete multiple keys by pattern
 * @param {string} pattern - Key pattern (e.g., 'user:*')
 */
const delPattern = async (pattern) => {
  if (!client || !isConnected) return;

  try {
    const keys = await client.keys(pattern);
    if (keys.length > 0) {
      await client.del(keys);
    }
  } catch (error) {
    logger.error(`Cache delete pattern error for ${pattern}:`, error);
  }
};

/**
 * Cache wrapper for functions
 * @param {string} key - Cache key
 * @param {Function} fn - Function to execute if cache miss
 * @param {number} ttl - Time to live in seconds
 * @returns {Promise<any>} - Cached or fresh data
 */
const cacheWrapper = async (key, fn, ttl = 3600) => {
  // Try to get from cache
  const cached = await get(key);
  if (cached !== null) {
    return cached;
  }

  // Execute function and cache result
  const result = await fn();
  await set(key, result, ttl);
  return result;
};

module.exports = {
  initRedis,
  get,
  set,
  del,
  delPattern,
  cacheWrapper
};
