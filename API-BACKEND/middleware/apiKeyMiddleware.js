const ApiKey = require("../models/ApiKey");
const ApiUsage = require("../models/ApiUsage");
const redis = require("../config/redis");

// In-memory rate limiting fallback
const memoryRateLimit = new Map();

exports.apiKeyMiddleware = async (req, res, next) => {
  try {
    // Get API Key from header
    const key = req.headers["x-api-key"];

    if (!key) {
      return res.status(401).json({
        message: "API key required",
      });
    }

    // Check API key in DB
    const apiKey = await ApiKey.findOne({ key });

    if (!apiKey) {
      return res.status(403).json({
        message: "Invalid API key",
      });
    }

    // RATE LIMIT (Redis or Memory)
    let current = 0;
    
    if (redis && redis.status === 'ready') {
      // Use Redis for rate limiting
      const redisKey = `rate_limit:${key}`;
      current = await redis.incr(redisKey);
      
      // Set expiry (60 seconds window)
      if (current === 1) {
        await redis.expire(redisKey, 60);
      }
    } else {
      // Fallback to in-memory rate limiting
      const now = Date.now();
      const windowStart = now - 60000; // 60 second window
      
      if (!memoryRateLimit.has(key)) {
        memoryRateLimit.set(key, []);
      }
      
      const requests = memoryRateLimit.get(key);
      
      // Remove old requests outside the window
      const validRequests = requests.filter(timestamp => timestamp > windowStart);
      memoryRateLimit.set(key, validRequests);
      
      // Add current request
      validRequests.push(now);
      current = validRequests.length;
      
      console.log(` Memory rate limit for key ${key}: ${current}/${apiKey.rateLimit}`);
    }

    if (current > apiKey.rateLimit) {
      return res.status(429).json({
        message: "Rate limit exceeded",
        "retry-after": 60,
        "limit": apiKey.rateLimit,
        "current": current
      });
    }

    // TRACK USAGE (for analytics)
    await ApiUsage.create({
      user: apiKey.user,              // for per-user analytics
      apiKey: key,
      endpoint: req.originalUrl,
    });

    // 👉 Attach data to request (optional but useful)
    req.apiKey = apiKey;
    req.userId = apiKey.user;

    next();
  } catch (error) {
    console.error("API Key Middleware Error:", error.message);

    res.status(500).json({
      message: "Server error in API key middleware",
    });
  }
};