import {
  CheckCircle2,
  Clock,
  AlertCircle,
  Loader2,
  TrendingUp
} from "lucide-react";

const DashboardCards = ({ stats }) => {
  const cards = [
    {
      name: "To Do",
      count: stats?.statusCounts?.todo || 0,
      color: "from-slate-500 to-slate-600",
      bgColor: "bg-slate-50 dark:bg-slate-900/30",
      icon: Clock,
      iconColor: "text-slate-500",
    },
    {
      name: "In Progress",
      count: stats?.statusCounts?.inProgress || 0,
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50 dark:bg-blue-900/30",
      icon: Loader2,
      iconColor: "text-blue-500",
    },
    {
      name: "In Review",
      count: stats?.statusCounts?.review || 0,
      color: "from-amber-500 to-amber-600",
      bgColor: "bg-amber-50 dark:bg-amber-900/30",
      icon: AlertCircle,
      iconColor: "text-amber-500",
    },
    {
      name: "Completed",
      count: stats?.statusCounts?.done || 0,
      color: "from-emerald-500 to-emerald-600",
      bgColor: "bg-emerald-50 dark:bg-emerald-900/30",
      icon: CheckCircle2,
      iconColor: "text-emerald-500",
    },
  ];

  const totalTasks = stats?.totalTasks || 0;
  const completedTasks = stats?.completedTasks || 0;
  const completionRate = totalTasks > 0
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0;

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <div
            key={card.name}
            className={`${card.bgColor} rounded-2xl p-5 border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all duration-300`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2 rounded-xl bg-gradient-to-r ${card.color}`}>
                <card.icon className="w-5 h-5 text-white" />
              </div>
              <span className="text-3xl font-bold text-gray-800 dark:text-white">
                {card.count}
              </span>
            </div>
            <h3 className="font-medium text-gray-600 dark:text-gray-300">
              {card.name}
            </h3>
          </div>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-500" />
            <span className="font-semibold text-gray-700 dark:text-gray-200">
              Overall Progress
            </span>
          </div>
          <span className="text-2xl font-bold text-indigo-600">
            {completionRate}%
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
          <div
            className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${completionRate}%` }}
          />
        </div>
        <div className="flex justify-between mt-2 text-sm text-gray-500 dark:text-gray-400">
          <span>{completedTasks} completed</span>
          <span>{totalTasks} total tasks</span>
        </div>
      </div>
    </div>
  );
};

export default DashboardCards;
