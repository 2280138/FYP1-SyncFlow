const crypto = require("crypto");
const sendEmail = require("./mailer.util");

const generateOTP = () => {
  return crypto.randomBytes(3).toString("hex").toUpperCase();
};

const sendOTP = async (user) => {
  const otp = generateOTP();

  user.verificationCode = otp;
  await user.save();

  await sendEmail({
    to: user.email,
    subject: "SyncFlow Login Verification Code",
    text: `Your OTP for SyncFlow login is: ${otp}`,
  });
};

module.exports = sendOTP;
