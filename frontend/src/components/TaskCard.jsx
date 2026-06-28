import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Edit, Trash, CheckCircle2, Circle, MoreVertical, Clock } from "lucide-react";

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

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
        return "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400 border-red-200 dark:border-red-900/50";
      case "Medium":
        return "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400 border-amber-200 dark:border-amber-900/50";
      case "Low":
        return "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border-slate-200 dark:border-slate-700";
      default:
        return "";
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Completed":
        return "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/50";
      case "In Progress":
        return "bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400 border-blue-200 dark:border-blue-900/50";
      default:
        return "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border-slate-200 dark:border-slate-700";
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== "Completed";
  const isCompleted = task.status === "Completed";

  const handleCheckboxToggle = () => {
    onStatusChange(task._id, isCompleted ? "Pending" : "Completed");
  };

  return (
    <motion.div
      layout
      whileHover={{ y: -4, scale: 1.015 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className={`bg-white dark:bg-slate-900 border rounded-2xl p-7 shadow-premium hover:shadow-premium-lg transition-all duration-300 flex flex-col justify-between select-none ${
        isCompleted ? "border-slate-200 dark:border-slate-800 opacity-65" : "border-slate-200/90 dark:border-slate-800/80"
      }`}
    >
      {/* Header: Toggle + Title + Dropdown */}
      <div className="flex items-start justify-between gap-4 mb-5">
        {/* Checkbox + Title */}
        <div className="flex gap-4 items-start flex-1 min-w-0">
          <button
            onClick={handleCheckboxToggle}
            className={`mt-0.5 shrink-0 transition-all duration-200 hover:scale-110 ${
              isCompleted ? "text-emerald-500 dark:text-emerald-400" : "text-slate-300 dark:text-slate-600 hover:text-blue-500"
            }`}
          >
            {isCompleted ? (
              <CheckCircle2 className="w-6 h-6" />
            ) : (
              <Circle className="w-6 h-6" />
            )}
          </button>

          <div className="min-w-0">
            <h4
              className={`text-lg font-bold tracking-tight leading-snug ${
                isCompleted ? "line-through text-slate-400" : "text-slate-900 dark:text-slate-100"
              }`}
            >
              {task.title}
            </h4>
          </div>
        </div>

        {/* 3-dot Dropdown */}
        <div className="relative shrink-0" ref={dropdownRef}>
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
          >
            <MoreVertical className="w-5 h-5" />
          </button>

          <AnimatePresence>
            {showDropdown && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -5 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -5 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-2 w-44 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-premium-lg py-2 z-30 overflow-hidden"
              >
                <button
                  onClick={() => { setShowDropdown(false); onEdit(task); }}
                  className="w-full text-left px-5 py-3 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-3 transition-colors"
                >
                  <Edit className="w-4 h-4 text-slate-500" />
                  Edit task
                </button>
                <button
                  onClick={() => { setShowDropdown(false); onDelete(task._id); }}
                  className="w-full text-left px-5 py-3 text-sm font-semibold text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 flex items-center gap-3 transition-colors"
                >
                  <Trash className="w-4 h-4" />
                  Delete task
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Description Preview */}
      {task.description && (
        <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed mb-6">
          {task.description}
        </p>
      )}

      {/* Footer: Tags + Due date + Avatar */}
      <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-5 mt-auto gap-3 flex-wrap">
        {/* Priority & Status Badges */}
        <div className="flex flex-wrap gap-2">
          <span className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-bold border ${getPriorityClasses(task.priority)}`}>
            {task.priority}
          </span>
          <span className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-bold border ${getStatusBadge(task.status)}`}>
            {task.status}
          </span>
        </div>

        {/* Due Date + Avatar */}
        <div className="flex items-center gap-4 shrink-0">
          {task.dueDate && (
            <div className={`flex items-center gap-1.5 text-xs font-semibold ${isOverdue ? "text-red-500 animate-pulse" : "text-slate-400 dark:text-slate-500"}`}>
              {isOverdue ? <Clock className="w-3.5 h-3.5" /> : <Calendar className="w-3.5 h-3.5" />}
              {isOverdue && <span>Overdue ·</span>}
              {formatDate(task.dueDate)}
            </div>
          )}

          {/* User initials avatar */}
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-xs font-bold flex items-center justify-center shadow-sm">
            U
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TaskCard;
