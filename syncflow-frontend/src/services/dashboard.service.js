import api from "./api";

/* GET DASHBOARD STATS */
export const getDashboardStats = () => api.get("/dashboard/stats");

/* GET ADMIN STATS */
export const getAdminStats = () => api.get("/dashboard/admin-stats");
