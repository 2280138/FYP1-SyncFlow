const express = require("express");
const router = express.Router();

const protect = require("../middleware/auth.middleware");
const { allowRoles } = require("../middleware/role.middleware");
const userController = require("../controllers/user.controller");

// ALL ROUTES REQUIRE AUTH
router.use(protect);

// GET ALL USERS (ALL LOGGED-IN USERS - for task assignment, team view)
router.get("/", userController.getUsers);

// ADMIN ONLY ROUTES
router.post("/", allowRoles("admin"), userController.addUser);
router.put("/:id", allowRoles("admin"), userController.editUser);
router.patch("/:id/deactivate", allowRoles("admin"), userController.deactivateUser);
router.delete("/:id", allowRoles("admin"), userController.removeUser);

module.exports = router;
