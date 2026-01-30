require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../models/user.model");

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL);

    const adminExists = await User.findOne({ role: "admin" });
    if (adminExists) {
      console.log("Admin already exists");
      process.exit(0);
    }

    await User.create({
      name: "Super Admin",
      email: "arihazenab@gmail.com",
      password: "admin123", // ✅ PLAIN password
      role: "admin",
      isActive: true,
    });

    console.log("Admin created successfully");
    process.exit(0);
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
};

createAdmin();
