import { Calendar, Tag, User } from "lucide-react";

const PRIORITY_COLORS = {
  Low: "bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300",
  Medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/50 dark:text-yellow-300",
  High: "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300",
};

const KanbanTaskCard = ({ task, status, onDragStart, onDragEnd, onClick }) => {
  const handleDragStart = (e) => {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("taskId", task._id);
    e.dataTransfer.setData("fromStatus", status);
    onDragStart?.();
  };

  const handleDragEnd = () => {
    onDragEnd?.();
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={() => onClick?.(task)}
      className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 cursor-pointer active:cursor-grabbing hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-800 transition-all group"
    >
      {/* Title */}
      <h4 className="font-medium text-gray-800 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
        {task.title}
      </h4>

      {/* Description */}
      {task.description && (
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">
          {task.description}
        </p>
      )}

      {/* Meta Info */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Priority */}
        <span
          className={`px-2 py-0.5 text-xs font-medium rounded-md ${PRIORITY_COLORS[task.priority] || PRIORITY_COLORS.Medium
            }`}
        >
          {task.priority}
        </span>

        {/* T-Shirt Size */}
        {task.tshirtSize && (
          <span className="px-2 py-0.5 text-xs font-medium rounded-md bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300">
            <Tag className="w-3 h-3 inline mr-1" />
            {task.tshirtSize}
          </span>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
        {/* Assignee */}
        <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
          <div className="w-6 h-6 rounded-full bg-gradient-to-r from-indigo-400 to-purple-400 flex items-center justify-center text-white text-xs font-medium">
            {(task.assignedTo?.name || "U").charAt(0).toUpperCase()}
          </div>
          <span className="truncate max-w-[80px]">
            {task.assignedTo?.name || "Unassigned"}
          </span>
        </div>

        {/* Due Date */}
        {task.dueDate && (
          <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
            <Calendar className="w-3.5 h-3.5" />
            {new Date(task.dueDate).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default KanbanTaskCard;
