const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
    },

    status: {
      type: String,
      enum: ["todo", "inProgress", "review", "done"],
      default: "todo",
    },

    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },

    tshirtSize: {
      type: String,
      enum: ["XS", "S", "M", "L", "XL"],
      required: true,
    },

    dueDate: {
      type: Date,
    },

    estimatedHours: {
      type: Number,
      default: 0,
    },

    actualHours: {
      type: Number,
      default: 0,
    },

    timeLogs: [
      {
        hours: { type: Number, required: true },
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        loggedAt: { type: Date, default: Date.now },
      },
    ],

    notes: {
      type: String,
    },

    comments: [
      {
        text: { type: String, required: true },
        author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        createdAt: { type: Date, default: Date.now },
      },
    ],

    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);
