import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getBoardService, moveTaskService } from "../../services/board.service";
import { getAllTasks } from "../../services/task.service";
import KanbanColumn from "./KanbanColumn";
import QuickTaskModal from "../task/QuickTaskModal";
import TaskDetailModal from "../task/TaskDetailModal";
import { Zap, RefreshCw, LayoutGrid } from "lucide-react";

const STATUSES = ["todo", "inProgress", "review", "done"];
const STATUS_LABELS = {
  todo: "To Do",
  inProgress: "In Progress",
  review: "Review",
  done: "Done",
};

const KanbanBoard = () => {
  const { projectKey } = useParams();
  const [tasks, setTasks] = useState({
    todo: [],
    inProgress: [],
    review: [],
    done: [],
  });
  const [loading, setLoading] = useState(true);
  const [showQuickTask, setShowQuickTask] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [draggedTask, setDraggedTask] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, [projectKey]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      // Try to get board first, fallback to all tasks
      if (projectKey) {
        const res = await getBoardService(projectKey);
        if (res.data?.data?.columns) {
          setTasks(res.data.data.columns);
        }
      } else {
        // Fetch all tasks and group by status
        const res = await getAllTasks();
        const allTasks = res.data?.data || [];
        const grouped = {
          todo: allTasks.filter((t) => t.status === "todo"),
          inProgress: allTasks.filter((t) => t.status === "inProgress"),
          review: allTasks.filter((t) => t.status === "review"),
          done: allTasks.filter((t) => t.status === "done"),
        };
        setTasks(grouped);
      }
    } catch (err) {
      console.error("Error fetching tasks", err);
      // Try fetching all tasks as fallback
      try {
        const res = await getAllTasks();
        const allTasks = res.data?.data || [];
        const grouped = {
          todo: allTasks.filter((t) => t.status === "todo"),
          inProgress: allTasks.filter((t) => t.status === "inProgress"),
          review: allTasks.filter((t) => t.status === "review"),
          done: allTasks.filter((t) => t.status === "done"),
        };
        setTasks(grouped);
      } catch (e) {
        console.error("Failed to fetch tasks", e);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDragStart = (task, fromStatus) => {
    setDraggedTask({ task, fromStatus });
  };

  const handleDragEnd = () => {
    setDraggedTask(null);
  };

  const handleDrop = async (toStatus) => {
    if (!draggedTask) return;

    const { task, fromStatus } = draggedTask;

    if (fromStatus === toStatus) {
      setDraggedTask(null);
      return;
    }

    // Optimistic update
    setTasks((prev) => {
      const newTasks = { ...prev };
      // Remove from old column
      newTasks[fromStatus] = prev[fromStatus].filter((t) => t._id !== task._id);
      // Add to new column
      newTasks[toStatus] = [...prev[toStatus], { ...task, status: toStatus }];
      return newTasks;
    });

    try {
      if (projectKey) {
        await moveTaskService({
          projectKey,
          taskId: task._id,
          fromStatus,
          toStatus,
        });
      } else {
        // Update task status directly
        const { updateTaskStatus } = await import("../../services/task.service");
        await updateTaskStatus(task._id, toStatus);
      }
    } catch (err) {
      console.error("Failed to move task", err);
      // Revert on error
      fetchTasks();
    }

    setDraggedTask(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  const totalTasks = Object.values(tasks).reduce((sum, arr) => sum + arr.length, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500">
            <LayoutGrid className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">
              Kanban Board
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {totalTasks} tasks across {STATUSES.length} columns
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={fetchTasks}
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

      {/* Kanban Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {STATUSES.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            label={STATUS_LABELS[status]}
            tasks={tasks[status] || []}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onDrop={handleDrop}
            isDragOver={draggedTask && draggedTask.fromStatus !== status}
            onTaskCreated={fetchTasks}
            onTaskClick={setSelectedTask}
          />
        ))}
      </div>

      <QuickTaskModal
        isOpen={showQuickTask}
        onClose={() => setShowQuickTask(false)}
        onTaskCreated={fetchTasks}
      />

      {selectedTask && (
        <TaskDetailModal
          isOpen={!!selectedTask}
          onClose={() => setSelectedTask(null)}
          task={selectedTask}
          onTaskUpdated={() => {
            fetchTasks();
          }}
        />
      )}
    </div>
  );
};

export default KanbanBoard;
