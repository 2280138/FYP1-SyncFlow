const {
  createBoardService,
  getBoardService,
  moveTaskService,
} = require("../services/board.service");

const { successResponse } = require("../utils/response.util");

/*
  CREATE BOARD
*/
exports.createBoard = async (req, res, next) => {
  try {
    const board = await createBoardService({
      ...req.body,
      createdBy: req.user.id,
    });

    return successResponse(res, board, "Board created");
  } catch (error) {
    next(error);
  }
};

/*
  GET BOARD
*/
exports.getBoard = async (req, res, next) => {
  try {
    const board = await getBoardService(req.params.projectKey);

    if (!board) {
      return res.status(404).json({
        success: false,
        message: "Board not found",
      });
    }

    return successResponse(res, board);
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message || "Board not found",
    });
  }
};

/*
  MOVE TASK
*/
exports.moveTask = async (req, res, next) => {
  try {
    const board = await moveTaskService(req.body);
    return successResponse(res, board, "Task moved");
  } catch (error) {
    next(error);
  }
};
