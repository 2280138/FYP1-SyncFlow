import api from "./api";

/* CREATE TASK */
export const createTask = (data) =>
  api.post("/tasks", data);

/* GET ALL TASKS */
export const getAllTasks = () =>
  api.get("/tasks");

/* UPDATE TASK */
export const updateTask = (taskId, data) =>
  api.put(`/tasks/${taskId}`, data);

/* UPDATE TASK STATUS */
export const updateTaskStatus = (taskId, status) =>
  api.patch(`/tasks/${taskId}/status`, { status });

/* DELETE (DEACTIVATE) */
export const deactivateTask = (taskId) =>
  api.patch(`/tasks/${taskId}/deactivate`);

/* ADD COMMENT */
export const addComment = (taskId, text) =>
  api.post(`/tasks/${taskId}/comments`, { text });

/* LOG TIME */
export const logTime = (taskId, hours) =>
  api.post(`/tasks/${taskId}/log-time`, { hours });
