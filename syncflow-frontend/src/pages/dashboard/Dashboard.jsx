import { useEffect, useState } from "react";
import { getDashboardStats } from "../../services/dashboard.service";
import DashboardCards from "./DashboardCards";
import DashboardCharts from "./DashboardCharts";
import RecentTasks from "./RecentTasks";
import QuickTaskModal from "../../components/task/QuickTaskModal";
import { Zap, RefreshCw } from "lucide-react";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showQuickTask, setShowQuickTask] = useState(false);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const res = await getDashboardStats();
      setStats(res.data.data);
    } catch (err) {
      console.error("Error fetching dashboard stats", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            Project Dashboard
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Track tasks across all development phases
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={fetchStats}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
          <button
            onClick={() => setShowQuickTask(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg shadow-indigo-500/30"
          >
            <Zap className="w-4 h-4" />
            Quick Task
          </button>
        </div>
      </div>

      <DashboardCards stats={stats} />
      <DashboardCharts stats={stats} />
      <RecentTasks tasks={stats?.recentTasks || []} />

      <QuickTaskModal
        isOpen={showQuickTask}
        onClose={() => setShowQuickTask(false)}
        onTaskCreated={fetchStats}
      />
    </div>
  );
};

export default Dashboard;
