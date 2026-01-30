import { useState, useEffect } from "react";
import {
    X,
    Calendar,
    Clock,
    User,
    MessageSquare,
    Send,
    AlertTriangle,
    CheckCircle2,
    Timer,
    FileText,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
    updateTask,
    addComment,
    logTime,
} from "../../services/task.service";
import toast from "react-hot-toast";

const TaskDetailModal = ({ isOpen, onClose, task, onTaskUpdated }) => {
    if (!isOpen || !task) return null;

    const [activeTab, setActiveTab] = useState("details");
    const [commentText, setCommentText] = useState("");
    const [logHours, setLogHours] = useState("");
    const [notes, setNotes] = useState(task.notes || "");
    const [loading, setLoading] = useState(false);
    const [localTask, setLocalTask] = useState(task);

    useEffect(() => {
        setLocalTask(task);
        setNotes(task.notes || "");
    }, [task]);

    const handleSaveNotes = async () => {
        try {
            const res = await updateTask(localTask._id, { notes });
            setLocalTask(res.data.data);
            onTaskUpdated();
            toast.success("Notes saved");
        } catch (err) {
            console.error(err);
            toast.error("Failed to save notes");
        }
    };

    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!commentText.trim()) return;

        try {
            setLoading(true);
            const res = await addComment(localTask._id, commentText);
            setLocalTask(res.data.data); // Update local task with new comment
            setCommentText("");
            toast.success("Comment added");
        } catch (err) {
            console.error(err);
            toast.error("Failed to add comment");
        } finally {
            setLoading(false);
        }
    };

    const handleLogTime = async (e) => {
        e.preventDefault();
        if (!logHours || isNaN(logHours) || Number(logHours) <= 0) return;

        try {
            setLoading(true);
            const res = await logTime(localTask._id, Number(logHours));
            setLocalTask(res.data.data);
            setLogHours("");
            onTaskUpdated();
            toast.success("Time logged");
        } catch (err) {
            console.error(err);
            toast.error("Failed to log time");
        } finally {
            setLoading(false);
        }
    };

    // Deviation Calculation
    const estimated = localTask.estimatedHours || 0;
    const actual = localTask.actualHours || 0;
    const deviation = estimated - actual;
    const isOverworked = deviation < 0;

    // Deadline Status
    const isOverdue =
        localTask.dueDate && new Date(localTask.dueDate) < new Date() && localTask.status !== "done";

    const formatDate = (date) => {
        if (!date) return "No Due Date";
        return new Date(date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        });
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.95, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.95, opacity: 0, y: 20 }}
                    className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-4xl h-[85vh] overflow-hidden flex flex-col"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header */}
                    <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6 flex items-start justify-between shrink-0">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className={`px-2 py-0.5 text-xs font-medium rounded-md ${localTask.priority === 'High' ? 'bg-red-100 text-red-700' :
                                    localTask.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                                        'bg-green-100 text-green-700'
                                    }`}>
                                    {localTask.priority} Priority
                                </span>
                                <span className="text-gray-400 text-sm">•</span>
                                <span className="text-gray-500 dark:text-gray-400 text-sm">{localTask.tshirtSize} Size</span>
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white leading-tight">
                                {localTask.title}
                            </h2>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors text-gray-500"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="flex flex-1 overflow-hidden">
                        {/* Left Panel: Details & Notes */}
                        <div className="flex-1 overflow-y-auto p-6 border-r border-gray-200 dark:border-gray-700 space-y-8">

                            {/* Description */}
                            <div>
                                <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                                    Description
                                </h3>
                                <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
                                    {localTask.description || "No description provided."}
                                </p>
                            </div>

                            {/* Notes Section (New) */}
                            <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 flex items-center gap-2">
                                        <FileText className="w-4 h-4" />
                                        Notes & Instructions
                                    </h3>
                                    <button
                                        onClick={handleSaveNotes}
                                        className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
                                    >
                                        Save
                                    </button>
                                </div>
                                <textarea
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    placeholder="Add extra instructions or notes here..."
                                    className="w-full bg-transparent border-0 focus:ring-0 p-0 text-gray-600 dark:text-gray-300 text-sm min-h-[100px] resize-y placeholder:text-gray-400"
                                />
                            </div>

                            {/* Comments Section */}
                            <div>
                                <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                                    <MessageSquare className="w-4 h-4" />
                                    Team Comments
                                </h3>

                                <div className="space-y-4 mb-4">
                                    {localTask.comments && localTask.comments.length > 0 ? (
                                        localTask.comments.map((comment, idx) => (
                                            <div key={idx} className="flex gap-3">
                                                <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-xs shrink-0">
                                                    {comment.author?.name?.[0] || "?"}
                                                </div>
                                                <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-2xl rounded-tl-none">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <span className="text-xs font-semibold text-gray-900 dark:text-white">
                                                            {comment.author?.name || "Unknown"}
                                                        </span>
                                                        <span className="text-[10px] text-gray-400">
                                                            {new Date(comment.createdAt).toLocaleString()}
                                                        </span>
                                                    </div>
                                                    <p className="text-sm text-gray-600 dark:text-gray-300">
                                                        {comment.text}
                                                    </p>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <p className="text-sm text-gray-400 italic">No comments yet.</p>
                                    )}
                                </div>

                                {/* Add Comment */}
                                <form onSubmit={handleAddComment} className="relative">
                                    <input
                                        type="text"
                                        value={commentText}
                                        onChange={(e) => setCommentText(e.target.value)}
                                        placeholder="Write a comment..."
                                        className="w-full pl-4 pr-12 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                                    />
                                    <button
                                        type="submit"
                                        disabled={!commentText.trim() || loading}
                                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors disabled:opacity-50"
                                    >
                                        <Send className="w-4 h-4" />
                                    </button>
                                </form>
                            </div>

                        </div>

                        {/* Right Panel: Sidebar Stats */}
                        <div className="w-80 bg-gray-50 dark:bg-gray-800/30 p-6 space-y-6 overflow-y-auto shrink-0">

                            {/* Deadline Tracker */}
                            <div className={`p-4 rounded-xl border ${isOverdue ? 'bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800' : 'bg-white border-gray-200 dark:bg-gray-800 dark:border-gray-700'}`}>
                                <h4 className={`text-sm font-semibold mb-3 flex items-center gap-2 ${isOverdue ? 'text-red-700 dark:text-red-300' : 'text-gray-700 dark:text-gray-200'}`}>
                                    <Calendar className="w-4 h-4" />
                                    Deadline Tracker
                                </h4>
                                <div className="space-y-2">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-gray-500 dark:text-gray-400">Due Date</span>
                                        <span className={`font-medium ${isOverdue ? 'text-red-600' : 'text-gray-900 dark:text-white'}`}>
                                            {formatDate(localTask.dueDate)}
                                        </span>
                                    </div>
                                    {isOverdue && (
                                        <div className="flex items-center gap-1 text-xs text-red-600 dark:text-red-400 font-medium mt-2">
                                            <AlertTriangle className="w-3 h-3" />
                                            Task is Overdue!
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Time Deviation & Logs */}
                            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4">
                                <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3 flex items-center gap-2">
                                    <Timer className="w-4 h-4" />
                                    Time & Deviation
                                </h4>

                                <div className="space-y-3 mb-4">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-500">Estimated</span>
                                        <span className="font-medium dark:text-white">{estimated}h</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-500">Actual</span>
                                        <span className="font-medium text-indigo-600 dark:text-indigo-400">{actual}h</span>
                                    </div>

                                    {/* Deviation Bar */}
                                    <div className="pt-2 border-t border-gray-100 dark:border-gray-700">
                                        <div className="flex justify-between text-xs mb-1">
                                            <span className="text-gray-500">Deviation</span>
                                            <span className={`font-bold ${isOverworked ? 'text-red-500' : 'text-green-500'}`}>
                                                {deviation > 0 ? `+${deviation}h (Saved)` : `${deviation}h (Over)`}
                                            </span>
                                        </div>
                                        {/* Visual Indicator: On-time vs Overworked */}
                                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mt-1 overflow-hidden">
                                            <div
                                                className={`h-full rounded-full ${isOverworked ? 'bg-red-500' : 'bg-green-500'}`}
                                                style={{ width: `${Math.min((actual / (estimated || 1)) * 100, 100)}%` }}
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Log Time Input */}
                                <form onSubmit={handleLogTime} className="flex gap-2">
                                    <input
                                        type="number"
                                        step="0.5"
                                        min="0"
                                        value={logHours}
                                        onChange={(e) => setLogHours(e.target.value)}
                                        placeholder="Ads hrs..."
                                        className="flex-1 px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:ring-1 focus:ring-indigo-500 outline-none"
                                    />
                                    <button
                                        type="submit"
                                        className="px-3 py-2 bg-gray-900 dark:bg-gray-600 text-white rounded-lg text-xs font-medium hover:bg-gray-800 transition-colors"
                                    >
                                        Log
                                    </button>
                                </form>

                                {/* Time Logs History (Mini) */}
                                {localTask.timeLogs?.length > 0 && (
                                    <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-700">
                                        <p className="text-xs font-medium text-gray-500 mb-2">Recent Logs</p>
                                        <div className="space-y-1 max-h-24 overflow-y-auto">
                                            {localTask.timeLogs.slice().reverse().map((log, i) => (
                                                <div key={i} className="flex justify-between text-xs text-gray-400">
                                                    <span>{new Date(log.loggedAt).toLocaleDateString()}</span>
                                                    <span>{log.hours}h</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                            </div>

                            {/* Assignee */}
                            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4">
                                <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3 flex items-center gap-2">
                                    <User className="w-4 h-4" />
                                    Assignee
                                </h4>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold">
                                        {localTask.assignedTo?.name?.[0] || "U"}
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                                            {localTask.assignedTo?.name || "Unassigned"}
                                        </p>
                                        <p className="text-xs text-gray-500">{localTask.assignedTo?.role || "Member"}</p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default TaskDetailModal;
