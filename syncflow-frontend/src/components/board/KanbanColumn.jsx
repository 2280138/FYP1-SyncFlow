import { useState, useEffect } from "react";
import { Plus, X } from "lucide-react";
import KanbanTaskCard from "./KanbanTaskCard";
import { createTask } from "../../services/task.service";
import { getAllUsers } from "../../services/user.service";
import toast from "react-hot-toast";

const STATUS_COLORS = {
  todo: "border-t-slate-400",
  inProgress: "border-t-blue-500",
  review: "border-t-amber-500",
  done: "border-t-emerald-500",
};

const STATUS_BG = {
  todo: "bg-slate-50 dark:bg-slate-900/30",
  inProgress: "bg-blue-50 dark:bg-blue-900/30",
  review: "bg-amber-50 dark:bg-amber-900/30",
  done: "bg-emerald-50 dark:bg-emerald-900/30",
};

const KanbanColumn = ({
  status,
  label,
  tasks,
  onDragStart,
  onDragEnd,
  onDrop,
  isDragOver,
  onTaskCreated,
  onTaskClick,
}) => {
  const [showForm, setShowForm] = useState(false);
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    assignedTo: "",
    tshirtSize: "M",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (showForm) {
      fetchUsers();
    }
  }, [showForm]);

  const fetchUsers = async () => {
    try {
      const res = await getAllUsers();
      setUsers(res.data || []);
    } catch (err) {
      console.error("Error fetching users", err);
    }
  };

  const handleSubmit = async () => {
    if (!formData.title.trim()) {
      toast.error("Task title is required");
      return;
    }
    if (!formData.assignedTo) {
      toast.error("Please assign the task");
      return;
    }

    setLoading(true);
    try {
      await createTask({
        title: formData.title,
        assignedTo: formData.assignedTo,
        tshirtSize: formData.tshirtSize,
        status: status,
        priority: "Medium",
      });
      toast.success("Task created!");
      setFormData({ title: "", assignedTo: "", tshirtSize: "M" });
      setShowForm(false);
      onTaskCreated?.();
    } catch (err) {
      console.error(err);
      toast.error("Failed to create task");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({ title: "", assignedTo: "", tshirtSize: "M" });
    setShowForm(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e) => {
    e.preventDefault();
    onDrop(status);
  };

  return (
    <div
      className={`rounded-2xl border-t-4 ${STATUS_COLORS[status]} ${STATUS_BG[status]} 
        min-h-[500px] transition-all duration-200 ${isDragOver ? "ring-2 ring-indigo-400 ring-offset-2" : ""
        }`}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      {/* Column Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-700 dark:text-gray-200">
            {label}
          </h3>
          <span className="px-2.5 py-1 text-sm font-medium bg-white dark:bg-gray-700 rounded-lg text-gray-600 dark:text-gray-300 shadow-sm">
            {tasks.length}
          </span>
        </div>
      </div>

      {/* Tasks */}
      <div className="p-3 space-y-3">
        {tasks.map((task) => (
          <KanbanTaskCard
            key={task._id}
            task={task}
            status={status}
            onDragStart={() => onDragStart(task, status)}
            onDragEnd={onDragEnd}
            onClick={onTaskClick}
          />
        ))}

        {/* Add Task Form */}
        {showForm ? (
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-600 space-y-3">
            <input
              type="text"
              placeholder="Task title..."
              value={formData.title}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, title: e.target.value }))
              }
              className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
              autoFocus
            />

            <select
              value={formData.assignedTo}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, assignedTo: e.target.value }))
              }
              className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
            >
              <option value="">Assign to...</option>
              {users.map((user) => (
                <option key={user._id} value={user._id}>
                  {user.name}
                </option>
              ))}
            </select>

            <div className="flex gap-1">
              {["XS", "S", "M", "L", "XL"].map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({ ...prev, tshirtSize: size }))
                  }
                  className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-all ${formData.tshirtSize === size
                    ? "bg-indigo-500 text-white"
                    : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                    }`}
                >
                  {size}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleCancel}
                disabled={loading}
                className="flex-1 flex items-center justify-center gap-1 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-sm font-medium"
              >
                <X className="w-4 h-4" />
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex-1 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:from-indigo-600 hover:to-purple-600 transition-all text-sm font-medium disabled:opacity-50"
              >
                {loading ? "Saving..." : "Add Task"}
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setShowForm(true)}
            className="w-full py-3 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:border-indigo-400 hover:text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Task
          </button>
        )}
      </div>
    </div>
  );
};

export default KanbanColumn;
