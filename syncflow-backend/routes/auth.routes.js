const express = require("express");
const router = express.Router();
const auth = require("../controllers/auth.controller");
const authMiddleware = require("../middleware/auth.middleware");

console.log("authMiddleware typeof:", typeof authMiddleware);
console.log("authMiddleware value:", authMiddleware);

/* Public */
router.post("/register", auth.register);
router.post("/login", auth.login);
router.post("/verify-otp", auth.verifyOTP);
router.post("/forgot-password", auth.forgotPassword);
router.post("/reset-password", auth.resetPassword);

/* Protected */
router.put("/change-password", authMiddleware, auth.changePassword);
router.put("/update-profile", authMiddleware, auth.updateProfile);

module.exports = router;
