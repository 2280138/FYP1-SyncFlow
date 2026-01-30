const User = require("../models/user.model");
const { hashPassword } = require("../utils/password.util");

// ADMIN: GET ALL USERS (except admin) + TASK COUNT
const getAllUsers = async () => {
  return await User.aggregate([
    {
      $match: { role: { $ne: "admin" } },
    },
    {
      $lookup: {
        from: "tasks", // Collection name
        localField: "_id",
        foreignField: "assignedTo",
        as: "tasks",
      },
    },
    {
      $project: {
        name: 1,
        email: 1,
        role: 1,
        assignedTasksCount: {
          $size: {
            $filter: {
              input: "$tasks",
              as: "task",
              cond: { $ne: ["$$task.status", "done"] }, // Optional: Only count active tasks? The user said "Workload visibility". Usually completed tasks aren't workload.
              // Let's stick to ALL tasks if unsure, or maybe exclude 'done'.
              // "Kis member ke paas kitne tasks hain" -> "Who is busy".
              // Done tasks don't make you busy.
              // So I'll filter for status != 'done'.
            },
          },
        },
      },
    },
  ]);
};

// ADMIN: CREATE USER
const createUser = async ({ name, email, password, role }) => {
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await hashPassword(password);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role, // tester | developer | projectmanager
  });

  return user;
};

// ADMIN: UPDATE USER
const updateUser = async (userId, data) => {
  const user = await User.findByIdAndUpdate(userId, data, {
    new: true,
  }).select("-password");

  if (!user) {
    throw new Error("User not found");
  }

  return user;
};

// ADMIN: DEACTIVATE USER
const deactivateUser = async (userId) => {
  const user = await User.findByIdAndUpdate(
    userId,
    { isActive: false },
    { new: true }
  );

  if (!user) {
    throw new Error("User not found");
  }

  return user;
};

// ADMIN: DELETE USER
const deleteUser = async (userId) => {
  const user = await User.findByIdAndDelete(userId);

  if (!user) {
    throw new Error("User not found");
  }

  return true;
};

module.exports = {
  getAllUsers,
  createUser,
  updateUser,
  deactivateUser,
  deleteUser,
};
