import api from "./api";

/* GET BOARD */
export const getBoardService = (projectKey) =>
  api.get(`/boards/${projectKey}`);

/* MOVE TASK (DRAG & DROP) */
/* MOVE TASK (DRAG & DROP) */
export const moveTaskService = (data) =>
  api.patch("/boards/move-task", data);

/* CREATE BOARD */
export const createBoardService = (data) =>
  api.post("/boards", data);
