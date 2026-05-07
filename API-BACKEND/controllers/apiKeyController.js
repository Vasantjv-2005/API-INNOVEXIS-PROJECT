const ApiKey = require("../models/ApiKey");
const crypto = require("crypto");

exports.createKey = async (req, res) => {
  try {
    const { name, plan } = req.body;
    const key = `sk_live_${crypto.randomBytes(32).toString("hex")}`;

    const data = await ApiKey.create({
      user: req.user._id,
      key,
      name: name || 'API Key',
      plan: plan || 'free',
      rateLimit: plan === 'premium' ? 10 : 5,
    });

    res.status(201).json({
      success: true,
      message: "API key created successfully",
      data: data
    });
  } catch (error) {
    console.error("Create API key error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create API key"
    });
  }
};

exports.getKeys = async (req, res) => {
  try {
    const keys = await ApiKey.find({ user: req.user._id });
    res.json({
      success: true,
      message: "API keys retrieved successfully",
      data: keys
    });
  } catch (error) {
    console.error("Get API keys error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve API keys"
    });
  }
};

exports.deleteKey = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Find the key and ensure it belongs to the user
    const apiKey = await ApiKey.findOne({ _id: id, user: req.user._id });
    
    if (!apiKey) {
      return res.status(404).json({
        success: false,
        message: "API key not found"
      });
    }

    await ApiKey.findByIdAndDelete(id);
    
    res.json({
      success: true,
      message: "API key deleted successfully"
    });
  } catch (error) {
    console.error("Delete API key error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete API key"
    });
  }
};