const Board = require("../models/board.model");
const Task = require("../models/task.model");

/* CREATE BOARD */
const createBoardService = async (data) => {
  return await Board.create(data);
};

/* GET BOARD (KANBAN) */
const getBoardService = async (projectKey) => {
  const board = await Board.findOne({ projectKey })
    .populate({
      path: "columns.todo",
      populate: { path: "assignedTo", select: "name email role" },
    })
    .populate({
      path: "columns.inProgress",
      populate: { path: "assignedTo", select: "name email role" },
    })
    .populate({
      path: "columns.review",
      populate: { path: "assignedTo", select: "name email role" },
    })
    .populate({
      path: "columns.done",
      populate: { path: "assignedTo", select: "name email role" },
    });

  if (!board) throw new Error("Board not found");
  return board;
};

/* MOVE TASK (DRAG & DROP) */
const moveTaskService = async ({
  projectKey,
  taskId,
  fromStatus,
  toStatus,
}) => {
  let board;

  // 🔹 CASE 1: FIRST TIME ADD
  if (!fromStatus) {
    board = await Board.findOne({ projectKey });

    if (!board) {
      throw new Error("Board not found");
    }

    board.columns[toStatus].push(taskId);
    await board.save();

    await Task.findByIdAndUpdate(taskId, { status: toStatus });

    return board;
  }

  // 🔹 CASE 2: MOVE BETWEEN COLUMNS
  board = await Board.findOne({
    [`columns.${fromStatus}`]: taskId,
  });

  if (!board) {
    throw new Error("Board not found");
  }

  board.columns[fromStatus] = board.columns[fromStatus].filter(
    (id) => id.toString() !== taskId
  );

  board.columns[toStatus].push(taskId);

  await board.save();

  await Task.findByIdAndUpdate(taskId, { status: toStatus });

  return board;
};

module.exports = {
  createBoardService,
  getBoardService,
  moveTaskService,
};
