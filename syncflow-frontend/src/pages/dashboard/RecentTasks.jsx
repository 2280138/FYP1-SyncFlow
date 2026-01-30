import { Calendar, User, Tag } from "lucide-react";

const STATUS_COLORS = {
  todo: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  inProgress: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  review: "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
  done: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300",
};

const STATUS_LABELS = {
  todo: "To Do",
  inProgress: "In Progress",
  review: "Review",
  done: "Done",
};

const PRIORITY_COLORS = {
  Low: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
  Medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300",
  High: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
};

const RecentTasks = ({ tasks = [] }) => {
  if (tasks.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
        <h3 className="font-semibold text-lg text-gray-700 dark:text-gray-200 mb-4">
          📋 Recent Tasks
        </h3>
        <div className="text-center py-8 text-gray-400">
          No tasks yet. Create your first task!
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
      <h3 className="font-semibold text-lg text-gray-700 dark:text-gray-200 mb-4">
        📋 Recent Tasks
      </h3>

      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task._id}
            className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-all group"
          >
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-800 dark:text-white truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {task.title}
              </p>
              <div className="flex items-center gap-3 mt-1 text-sm text-gray-500 dark:text-gray-400">
                <span className="flex items-center gap-1">
                  <User className="w-3.5 h-3.5" />
                  {task.assignee}
                </span>
                {task.dueDate && (
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(task.dueDate).toLocaleDateString()}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 ml-4">
              <span
                className={`px-2.5 py-1 text-xs font-medium rounded-lg ${STATUS_COLORS[task.status] || STATUS_COLORS.todo
                  }`}
              >
                {STATUS_LABELS[task.status] || task.status}
              </span>
              <span
                className={`px-2.5 py-1 text-xs font-medium rounded-lg ${PRIORITY_COLORS[task.priority] || PRIORITY_COLORS.Medium
                  }`}
              >
                {task.priority}
              </span>
              {task.tshirtSize && (
                <span className="px-2.5 py-1 text-xs font-medium rounded-lg bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300">
                  <Tag className="w-3 h-3 inline mr-1" />
                  {task.tshirtSize}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentTasks;
