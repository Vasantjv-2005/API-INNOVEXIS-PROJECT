const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // ✅ NEW
    apiKey: String,
    endpoint: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("ApiUsage", schema);