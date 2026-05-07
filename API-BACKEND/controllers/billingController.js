const ApiUsage = require("../models/ApiUsage");

exports.getBilling = async (req, res) => {
  const total = await ApiUsage.countDocuments();

  res.json({
    
    totalRequests: total,
    totalCost: total * 0.01,
  });
};