const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

const authMiddleware = async (req, res, next) => {
  try {
    /* -------------------- GET TOKEN -------------------- */
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ message: "Authorization token missing" });
    }

    const token = authHeader.split(" ")[1];

    /* -------------------- VERIFY TOKEN -------------------- */
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    /* -------------------- FIND USER -------------------- */
    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    /* -------------------- ATTACH USER -------------------- */
    req.user = {
      id: user._id,
      role: user.role,
      email: user.email,
      name: user.name,
    };

    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

module.exports = authMiddleware;
