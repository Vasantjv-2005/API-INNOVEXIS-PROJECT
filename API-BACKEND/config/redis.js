const Redis = require("ioredis");

let redis = null;

try {
  redis = new Redis(process.env.REDIS_URL, {
    retryDelayOnFailover: 100,
    maxRetriesPerRequest: 3,
    lazyConnect: true,
  });

  redis.on('error', (err) => {
    console.log('⚠️ Redis connection failed, continuing without Redis:', err.message);
    redis = null;
  });

  redis.on('connect', () => {
    console.log('✅ Redis Connected');
  });

  // Try to connect
  redis.connect().catch(() => {
    console.log('⚠️ Redis not available, continuing without Redis');
    redis = null;
  });

} catch (error) {
  console.log('⚠️ Redis initialization failed, continuing without Redis');
  redis = null;
}

module.exports = redis;