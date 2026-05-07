const express = require("express");
const router = express.Router();
const fetch = require("node-fetch");

const { apiKeyMiddleware } = require("../middleware/apiKeyMiddleware");

router.get("/external", apiKeyMiddleware, async (req, res) => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");

    if (!response.ok) {
      throw new Error("External API failed");
    }

    const data = await response.json();

    res.json(data.slice(0, 5)); // return only 5 items (clean output)
  } catch (error) {
    console.error("FETCH ERROR:", error.message);

    res.status(500).json({
      message: "Error fetching external API",
      error: error.message, // 
    });
  }
});

// Simple test endpoint for API key validation
router.get("/test", apiKeyMiddleware, async (req, res) => {
  try {
    res.json({
      success: true,
      message: "API key is valid",
      data: {
        apiKey: req.apiKey.key,
        plan: req.apiKey.plan,
        rateLimit: req.apiKey.rateLimit,
        user: {
          id: req.userId,
          // Note: user details would be populated if you populate user data
        },
        timestamp: new Date().toISOString(),
        usage: {
          requests: "Tracked in database",
          remaining: `${req.apiKey.rateLimit - 1} requests left in current window`
        }
      }
    });
  } catch (error) {
    console.error("TEST ENDPOINT ERROR:", error.message);
    res.status(500).json({
      success: false,
      message: "Error in test endpoint",
      error: error.message
    });
  }
});

module.exports = router;