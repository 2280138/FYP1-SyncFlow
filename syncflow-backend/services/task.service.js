const Task = require("../models/task.model");

/* CREATE TASK */
const createTask = async (data, userId) => {
  return await Task.create({
    ...data,
    createdBy: userId,
  });
};

/* GET ALL TASKS */
const getAllTasks = async () => {
  return await Task.find({ isActive: true })
    .populate("assignedTo", "name email role")
    .populate("createdBy", "name email");
};

/* UPDATE TASK */
const updateTask = async (taskId, data) => {
  const task = await Task.findById(taskId);
  if (!task) throw new Error("Task not found");

  Object.assign(task, data);
  await task.save();
  return task;
};

/* UPDATE TASK STATUS (KANBAN MOVE) */
const updateTaskStatus = async (taskId, status) => {
  const task = await Task.findById(taskId);
  if (!task) throw new Error("Task not found");

  task.status = status;
  await task.save();
  return task;
};

/* DEACTIVATE TASK */
const deactivateTask = async (taskId) => {
  const task = await Task.findById(taskId);
  if (!task) throw new Error("Task not found");

  task.isActive = false;
  await task.save();
  await task.save();
};

/* ADD COMMENT */
const addComment = async (taskId, userId, text) => {
  const task = await Task.findById(taskId);
  if (!task) throw new Error("Task not found");

  task.comments.push({ text, author: userId });
  await task.save();
  return task.populate("comments.author", "name email");
};

/* LOG TIME */
const logTime = async (taskId, userId, hours) => {
  const task = await Task.findById(taskId);
  if (!task) throw new Error("Task not found");

  task.timeLogs.push({ hours, user: userId });
  task.actualHours += Number(hours);
  await task.save();
  return task;
};

module.exports = {
  createTask,
  getAllTasks,
  updateTask,
  updateTaskStatus,
  deactivateTask,
  addComment,
  logTime,
};
