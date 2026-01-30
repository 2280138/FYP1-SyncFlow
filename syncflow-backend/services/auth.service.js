const User = require("../models/user.model");
const sendOTP = require("../utils/otp.util");
const generateToken = require("../utils/jwt.util");

/* ---------------- REGISTER ---------------- */
const allowedRoles = ["admin", "tester", "developer", "projectmanager"];

const registerUser = async ({ name, email, password, role }) => {
  if (!role) {
    throw new Error("Role is required");
  }

  if (!allowedRoles.includes(role)) {
    throw new Error("Invalid role selected");
  }

  const userExists = await User.findOne({ email });
  if (userExists) {
    throw new Error("Email already exists");
  }

  return await User.create({ name, email, password, role });
};

/* ---------------- LOGIN ---------------- */
const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error("Invalid credentials");

  const isMatch = await user.comparePassword(password);
  if (!isMatch) throw new Error("Invalid credentials");

  await sendOTP(user);
};

/* ---------------- VERIFY LOGIN OTP ---------------- */
const verifyOTP = async ({ email, otp }) => {
  const user = await User.findOne({ email });

  if (!user || !user.verificationCode) {
    throw new Error("Invalid verification code");
  }

  if (user.verificationCode !== otp.toUpperCase()) {
    throw new Error("Invalid verification code");
  }

  // OTP verified → clear it
  user.verificationCode = undefined;
  await user.save();

  return generateToken({
    id: user._id,
    role: user.role,
    email: user.email,
  });
};

/* ---------------- FORGOT PASSWORD ---------------- */
const forgotPassword = async (email) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error("User not found");

  await sendOTP(user);
};

/* ---------------- RESET PASSWORD ---------------- */
const resetPassword = async ({ email, code, newPassword }) => {
  const user = await User.findOne({ email });

  if (!user || user.verificationCode !== code)
    throw new Error("Invalid or expired code");

  user.password = newPassword;
  user.verificationCode = undefined;
  await user.save();
};

/* ---------------- CHANGE PASSWORD (LOGGED IN) ---------------- */
const changePassword = async (userId, { oldPassword, newPassword }) => {
  const user = await User.findById(userId);

  /* ADD THIS CHECK HERE */
  if (!user) {
    throw new Error("User not found");
  }

  const isMatch = await user.comparePassword(oldPassword);
  if (!isMatch) {
    throw new Error("Old password incorrect");
  }

  user.password = newPassword;
  await user.save();
};


/* ---------------- UPDATE PROFILE ---------------- */
const updateProfile = async (userId, data) => {
  const allowedFields = ["name", "email"];
  const updateData = {};

  allowedFields.forEach((field) => {
    if (data[field]) updateData[field] = data[field];
  });

  return await User.findByIdAndUpdate(userId, updateData, { new: true });
};

module.exports = {
  registerUser,
  loginUser,
  verifyOTP,
  forgotPassword,
  resetPassword,
  changePassword,
  updateProfile,
};
