const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  user: mongoose.Schema.Types.ObjectId,
  totalRequests: Number,
  totalCost: Number,
});

module.exports = mongoose.model("Billing", schema);