const authService = require("../services/auth.service");

/* REGISTER */
exports.register = async (req, res) => {
  try {
    await authService.registerUser(req.body);
    res.status(201).json({ message: "User registered successfully" });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

/* LOGIN */
exports.login = async (req, res) => {
  try {
    await authService.loginUser(req.body);
    res.json({ message: "OTP sent to email" });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

/* VERIFY OTP */
exports.verifyOTP = async (req, res) => {
  try {
    const token = await authService.verifyOTP(req.body);
    res.json({ token });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

/* FORGOT PASSWORD */
exports.forgotPassword = async (req, res) => {
  try {
    await authService.forgotPassword(req.body.email);
    res.json({ message: "Reset code sent to email" });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

/* RESET PASSWORD */
exports.resetPassword = async (req, res) => {
  try {
    await authService.resetPassword(req.body);
    res.json({ message: "Password reset successful" });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

/* CHANGE PASSWORD */
exports.changePassword = async (req, res) => {
  try {
    await authService.changePassword(req.user.id, req.body);
    res.json({ message: "Password changed successfully" });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

/* UPDATE PROFILE */
exports.updateProfile = async (req, res) => {
  try {
    const user = await authService.updateProfile(req.user.id, req.body);
    res.json(user);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};
