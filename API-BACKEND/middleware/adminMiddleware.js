exports.adminOnly = (req, res, next) => {
  try {
    // Check if user exists (set by authMiddleware)
    if (!req.user) {
      return res.status(401).json({
        message: "Not authorized",
      });
    }

    // Check role
    if (req.user.role !== "admin") {
      return res.status(403).json({
        message: "Access denied. Admin only",
      });
    }

    next();
  } catch (error) {
    console.error("Admin Middleware Error:", error.message);

    res.status(500).json({
      message: "Server error in admin middleware",
    });
  }
};