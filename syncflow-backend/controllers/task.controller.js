const taskService = require("../services/task.service");

/* CREATE TASK */
exports.createTask = async (req, res) => {
  try {
    const task = await taskService.createTask(req.body, req.user.id);
    res.status(201).json({ success: true, data: task });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

/* GET ALL TASKS */
exports.getTasks = async (req, res) => {
  try {
    const tasks = await taskService.getAllTasks();
    res.json({ success: true, data: tasks });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

/* UPDATE TASK */
exports.updateTask = async (req, res) => {
  try {
    const task = await taskService.updateTask(req.params.id, req.body);
    res.json({ success: true, data: task });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

/* UPDATE TASK STATUS */
exports.updateStatus = async (req, res) => {
  try {
    const task = await taskService.updateTaskStatus(
      req.params.id,
      req.body.status
    );
    res.json({ success: true, data: task });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

/* DEACTIVATE TASK */
exports.deactivateTask = async (req, res) => {
  try {
    await taskService.deactivateTask(req.params.id);
    res.json({ success: true, message: "Task deactivated" });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

/* ADD COMMENT */
exports.addComment = async (req, res) => {
  try {
    const task = await taskService.addComment(
      req.params.id,
      req.user.id,
      req.body.text
    );
    res.json({ success: true, data: task });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

/* LOG TIME */
exports.logTime = async (req, res) => {
  try {
    const task = await taskService.logTime(
      req.params.id,
      req.user.id,
      req.body.hours
    );
    res.json({ success: true, data: task });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};
