const express = require("express");
const router = express.Router();

const { getAdminDashboard } = require("../controllers/adminController");
const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

// Admin Dashboard Route
router.get("/dashboard", protect, adminOnly, getAdminDashboard);

module.exports = router;