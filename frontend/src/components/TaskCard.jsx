import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, AlertCircle, Edit, Trash, CheckCircle2, Circle, MoreVertical } from "lucide-react";

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const getPriorityClasses = (priority) => {
    switch (priority) {
      case "High":
        return "bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-400 border-red-100 dark:border-red-900/50";
      case "Medium":
        return "bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400 border-amber-100 dark:border-amber-900/50";
      case "Low":
        return "bg-slate-50 text-slate-700 dark:bg-slate-800 dark:text-slate-400 border-slate-200 dark:border-slate-700";
      default:
        return "";
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Completed":
        return "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/50";
      case "In Progress":
        return "bg-blue-50 text-blue-700 dark:bg-blue-950/20 dark:text-blue-450 border-blue-100 dark:border-blue-900/50";
      default:
        return "bg-slate-50 text-slate-700 dark:bg-slate-800 dark:text-slate-400 border-slate-200 dark:border-slate-700";
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== "Completed";
  const isCompleted = task.status === "Completed";

  const handleCheckboxToggle = () => {
    onStatusChange(task._id, isCompleted ? "Pending" : "Completed");
  };

  return (
    <motion.div
      layout
      whileHover={{ y: -3, scale: 1.01 }}
      className={`bg-white dark:bg-slate-900 border rounded-xl p-4.5 shadow-premium transition-all duration-200 flex flex-col justify-between select-none ${
        isCompleted ? "border-slate-200 dark:border-slate-800 opacity-60" : "border-slate-200/90 dark:border-slate-800/80"
      }`}
    >
      <div className="flex items-start justify-between gap-3 mb-2.5">
        {/* Toggle complete checkbox & title */}
        <div className="flex gap-2.5 items-start flex-1 min-w-0">
          <button
            onClick={handleCheckboxToggle}
            className={`mt-0.5 shrink-0 transition-colors ${
              isCompleted ? "text-emerald-600 dark:text-emerald-500" : "text-slate-300 dark:text-slate-700 hover:text-blue-600"
            }`}
          >
            {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
          </button>
          
          <div className="min-w-0">
            <h4 className={`text-sm font-semibold tracking-tight leading-tight ${isCompleted ? "line-through text-slate-400" : "text-slate-900 dark:text-slate-100"}`}>
              {task.title}
            </h4>
          </div>
        </div>

        {/* Dropdown Options */}
        <div className="relative shrink-0" ref={dropdownRef}>
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <MoreVertical className="w-4 h-4" />
          </button>

          <AnimatePresence>
            {showDropdown && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="absolute right-0 mt-1 w-32 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-lg py-1 z-20 text-xs font-semibold"
              >
                <button
                  onClick={() => { setShowDropdown(false); onEdit(task); }}
                  className="w-full text-left px-3 py-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2"
                >
                  <Edit className="w-3.5 h-3.5" /> Edit task
                </button>
                <button
                  onClick={() => { setShowDropdown(false); onDelete(task._id); }}
                  className="w-full text-left px-3 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 flex items-center gap-2"
                >
                  <Trash className="w-3.5 h-3.5" /> Delete task
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Description Preview */}
      {task.description && (
        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed mb-4">
          {task.description}
        </p>
      )}

      {/* Bottom tags and user initials */}
      <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-3.5 mt-auto gap-2">
        <div className="flex flex-wrap gap-1.5">
          <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold border ${getPriorityClasses(task.priority)}`}>
            {task.priority}
          </span>
          <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold border ${getStatusBadge(task.status)}`}>
            {task.status}
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {task.dueDate && (
            <div className={`flex items-center gap-1 text-[10px] font-bold ${isOverdue ? "text-red-600 animate-pulse" : "text-slate-400"}`}>
              <Calendar className="w-3 h-3" />
              {isOverdue && "Overdue · "}
              {formatDate(task.dueDate)}
            </div>
          )}

          {/* Simple initials user avatar */}
          <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-slate-800 text-blue-600 dark:text-blue-400 text-[10px] font-bold flex items-center justify-center border border-blue-200/50 dark:border-slate-700">
            U
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TaskCard;
