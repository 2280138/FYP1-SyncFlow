const mongoose = require("mongoose");

const boardSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    projectKey: {
      type: String,
      unique: true,
      required: true,
    },

    columns: {
      todo: [{ type: mongoose.Schema.Types.ObjectId, ref: "Task" }],
      inProgress: [{ type: mongoose.Schema.Types.ObjectId, ref: "Task" }],
      review: [{ type: mongoose.Schema.Types.ObjectId, ref: "Task" }],
      done: [{ type: mongoose.Schema.Types.ObjectId, ref: "Task" }],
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

module.exports = mongoose.model("Board", boardSchema);
