const express = require("express");
const router = express.Router();

const {
  createBoard,
  getBoard,
  moveTask,
} = require("../controllers/board.controller");

const authMiddleware = require("../middleware/auth.middleware");
const { allowRoles } = require("../middleware/role.middleware");

/*
  CREATE BOARD
  Admin / Project Manager
*/
router.post(
  "/",
  authMiddleware,
  allowRoles("admin", "projectmanager"),
  createBoard
);

/*
  GET BOARD (KANBAN VIEW)
  Any logged-in user
*/
router.get(
  "/:projectKey",
  authMiddleware,
  getBoard
);

/*
  MOVE TASK (DRAG & DROP)
  Admin / Project Manager
*/
router.patch(
  "/move-task",
  authMiddleware,
  allowRoles("admin", "projectmanager"),
  moveTask
);

module.exports = router;
