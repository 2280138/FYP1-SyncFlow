const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const { allowRoles } = require("../middleware/role.middleware");
const dashboardController = require("../controllers/dashboard.controller");

/* ALL DASHBOARD ROUTES REQUIRE LOGIN */
router.use(authMiddleware);

/* GET DASHBOARD STATS (ALL LOGGED USERS) */
router.get("/stats", dashboardController.getStats);

/* GET ADMIN STATS (ADMIN ONLY) */
router.get("/admin-stats", allowRoles("admin"), dashboardController.getAdminStats);

module.exports = router;
