const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const { allowRoles } = require("../middleware/role.middleware");
const taskController = require("../controllers/task.controller");

/* ALL TASK ROUTES REQUIRE LOGIN */
router.use(authMiddleware);

/* CREATE TASK (ADMIN / PM) */
router.post("/", allowRoles("admin", "projectmanager"), taskController.createTask);

/* GET TASKS (ALL LOGGED USERS) */
router.get("/", taskController.getTasks);

/* UPDATE TASK */
router.put("/:id", allowRoles("admin", "projectmanager"), taskController.updateTask);

/* UPDATE STATUS (KANBAN MOVE) */
router.patch("/:id/status", taskController.updateStatus);

/* DEACTIVATE TASK */
router.patch("/:id/deactivate", allowRoles("admin"), taskController.deactivateTask);

/* ADD COMMENT */
router.post("/:id/comments", taskController.addComment);

/* LOG TIME */
router.post("/:id/log-time", taskController.logTime);

module.exports = router;
