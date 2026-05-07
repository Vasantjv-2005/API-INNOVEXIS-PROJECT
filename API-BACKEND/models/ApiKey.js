const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  key: String,
  name: { type: String, default: "API Key" },
  plan: { type: String, default: "free" },
  rateLimit: { type: Number, default: 10 },
  lastUsed: { type: Date, default: null },
}, { timestamps: true });

module.exports = mongoose.model("ApiKey", schema);