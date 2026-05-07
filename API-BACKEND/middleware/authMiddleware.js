const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.protect = async (req, res, next) => {
  let token;

  try {
    // ✅ Check header exists
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      
      // ✅ Extract token
      token = req.headers.authorization.split(" ")[1];

      console.log("TOKEN RECEIVED:", token); // DEBUG

      // ❌ If token missing
      if (!token) {
        return res.status(401).json({ message: "No token provided" });
      }

      // ✅ Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // ✅ Attach user
      req.user = await User.findById(decoded.id).select("-password");

      next();

    } else {
      return res.status(401).json({ message: "Not authorized, no token" });
    }

  } catch (error) {
    console.error("JWT ERROR:", error.message);

    return res.status(401).json({
      message: "Invalid token",
      error: error.message,
    });
  }
};