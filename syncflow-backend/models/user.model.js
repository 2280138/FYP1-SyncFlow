const mongoose = require("mongoose");
const { hashPassword, comparePassword } = require("../utils/password.util");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["admin", "tester", "developer", "projectmanager"],
      required: true,
    },

    // User deactivated or active
    isActive: {
      type: Boolean,
      default: true,
    },

    verificationCode: String,  // for login OTP & reset password
  },
  { timestamps: true }
);

/* HASH PASSWORD BEFORE SAVE */
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  this.password = await hashPassword(this.password);
});

/* COMPARE PASSWORD */
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await comparePassword(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
