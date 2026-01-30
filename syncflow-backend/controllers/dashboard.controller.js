const dashboardService = require("../services/dashboard.service");

/* GET DASHBOARD STATS */
exports.getStats = async (req, res) => {
    try {
        const stats = await dashboardService.getDashboardStats(
            req.user.id,
            req.user.role
        );
        res.json({ success: true, data: stats });
    } catch (e) {
        res.status(400).json({ message: e.message });
    }
};

/* GET ADMIN STATS */
exports.getAdminStats = async (req, res) => {
    try {
        const stats = await dashboardService.getAdminStats();
        res.json({ success: true, data: stats });
    } catch (e) {
        res.status(400).json({ message: e.message });
    }
};
