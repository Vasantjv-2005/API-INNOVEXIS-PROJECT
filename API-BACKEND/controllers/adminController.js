const User = require("../models/User");
const ApiKey = require("../models/ApiKey");
const ApiUsage = require("../models/ApiUsage");

exports.getAdminDashboard = async (req, res) => {
  const totalUsers = await User.countDocuments();
  const totalKeys = await ApiKey.countDocuments();
  const totalRequests = await ApiUsage.countDocuments();

  const revenue = totalRequests * 0.01;

  res.json({
    totalUsers,
    totalKeys,
    totalRequests,
    revenue,
  });
};