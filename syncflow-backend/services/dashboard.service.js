const Task = require("../models/task.model");
const User = require("../models/user.model");

/* GET DASHBOARD STATS */
const getDashboardStats = async (userId, userRole) => {
    // Base query - active tasks only
    const baseQuery = { isActive: true };

    // For non-admin users, optionally filter by assigned tasks
    const userTaskQuery =
        userRole === "admin" ? baseQuery : { ...baseQuery, assignedTo: userId };

    // Get all tasks for stats
    const allTasks = await Task.find(baseQuery).populate("assignedTo", "name");

    // Task counts by status
    const statusCounts = {
        todo: allTasks.filter((t) => t.status === "todo").length,
        inProgress: allTasks.filter((t) => t.status === "inProgress").length,
        review: allTasks.filter((t) => t.status === "review").length,
        done: allTasks.filter((t) => t.status === "done").length,
    };

    // Priority counts
    const priorityCounts = {
        Low: allTasks.filter((t) => t.priority === "Low").length,
        Medium: allTasks.filter((t) => t.priority === "Medium").length,
        High: allTasks.filter((t) => t.priority === "High").length,
    };

    // Calculate hours
    const totalEstimatedHours = allTasks.reduce(
        (sum, t) => sum + (t.estimatedHours || 0),
        0
    );
    const completedHours = allTasks
        .filter((t) => t.status === "done")
        .reduce((sum, t) => sum + (t.estimatedHours || 0), 0);

    // Team workload (tasks per user)
    const workloadMap = {};
    allTasks.forEach((task) => {
        if (task.assignedTo) {
            const userName = task.assignedTo.name || "Unassigned";
            workloadMap[userName] = (workloadMap[userName] || 0) + 1;
        }
    });
    const teamWorkload = Object.entries(workloadMap).map(([name, tasks]) => ({
        name,
        tasks,
    }));

    // Recent tasks (last 5)
    const recentTasks = await Task.find(baseQuery)
        .sort({ createdAt: -1 })
        .limit(5)
        .populate("assignedTo", "name");

    // User's own tasks (for team members)
    const myTasks = await Task.find(userTaskQuery)
        .sort({ createdAt: -1 })
        .limit(10)
        .populate("assignedTo", "name");

    return {
        statusCounts,
        priorityCounts,
        totalTasks: allTasks.length,
        completedTasks: statusCounts.done,
        totalEstimatedHours,
        completedHours,
        teamWorkload,
        recentTasks: recentTasks.map((t) => ({
            _id: t._id,
            title: t.title,
            status: t.status,
            priority: t.priority,
            tshirtSize: t.tshirtSize,
            assignee: t.assignedTo?.name || "Unassigned",
            dueDate: t.dueDate,
        })),
        myTasks: myTasks.map((t) => ({
            _id: t._id,
            title: t.title,
            status: t.status,
            priority: t.priority,
            tshirtSize: t.tshirtSize,
            dueDate: t.dueDate,
        })),
    };
};

/* GET ADMIN STATS */
const getAdminStats = async () => {
    const totalUsers = await User.countDocuments({ isActive: true });
    const totalTasks = await Task.countDocuments({ isActive: true });

    const usersByRole = await User.aggregate([
        { $match: { isActive: true } },
        { $group: { _id: "$role", count: { $sum: 1 } } },
    ]);

    const tasksByStatus = await Task.aggregate([
        { $match: { isActive: true } },
        { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    const recentUsers = await User.find({ isActive: true })
        .sort({ createdAt: -1 })
        .limit(5)
        .select("-password");

    return {
        totalUsers,
        totalTasks,
        usersByRole: usersByRole.reduce(
            (acc, curr) => ({ ...acc, [curr._id]: curr.count }),
            {}
        ),
        tasksByStatus: tasksByStatus.reduce(
            (acc, curr) => ({ ...acc, [curr._id]: curr.count }),
            {}
        ),
        recentUsers,
    };
};

module.exports = {
    getDashboardStats,
    getAdminStats,
};
