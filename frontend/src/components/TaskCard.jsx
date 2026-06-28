import { motion } from "framer-motion";
import { MoreHorizontal, Pencil, Trash2, Clock, CheckCircle2, Circle } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setShowMenu(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const priorityColor = {
    High: "bg-notion-red-bg text-notion-red",
    Medium: "bg-notion-orange-bg text-notion-orange",
    Low: "bg-notion-gray-bg text-notion-text-secondary",
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== "Completed";
  const isCompleted = task.status === "Completed";

  const toggleComplete = () => {
    onStatusChange(task._id, isCompleted ? "Pending" : "Completed");
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, height: 0, marginBottom: 0 }}
      className={`group flex items-start gap-3 px-2 py-2 rounded hover:bg-notion-bg-hover transition-colors cursor-default border-b border-notion-border-light ${
        isCompleted ? "opacity-50" : ""
      }`}
    >
      {/* Checkbox */}
      <button
        onClick={toggleComplete}
        className={`mt-0.5 shrink-0 transition-colors ${
          isCompleted ? "text-notion-blue" : "text-notion-border hover:text-notion-blue"
        }`}
      >
        {isCompleted ? <CheckCircle2 className="w-[18px] h-[18px]" /> : <Circle className="w-[18px] h-[18px]" />}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className={`text-sm leading-snug ${isCompleted ? "line-through text-notion-text-muted" : "text-notion-text"}`}>
            {task.title}
          </span>
        </div>
        {task.description && (
          <p className="text-[13px] text-notion-text-secondary line-clamp-1">{task.description}</p>
        )}
        <div className="flex items-center gap-2 mt-1.5 flex-wrap">
          <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-medium ${priorityColor[task.priority]}`}>
            {task.priority}
          </span>
          {task.status !== "Completed" && task.status !== "Pending" && (
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-medium bg-notion-blue-bg text-notion-blue">
              {task.status}
            </span>
          )}
          {task.dueDate && (
            <span className={`inline-flex items-center gap-1 text-[11px] ${isOverdue ? "text-notion-red font-medium" : "text-notion-text-muted"}`}>
              <Clock className="w-3 h-3" />
              {isOverdue ? "Overdue · " : ""}{formatDate(task.dueDate)}
            </span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="relative shrink-0" ref={menuRef}>
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="p-1 rounded hover:bg-notion-bg-active text-notion-icon opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <MoreHorizontal className="w-4 h-4" />
        </button>

        {showMenu && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute right-0 top-full mt-1 w-[160px] bg-notion-bg border border-notion-border rounded-md shadow-lg z-20 py-1 text-sm"
          >
            <button
              onClick={() => { setShowMenu(false); onEdit(task); }}
              className="w-full text-left px-3 py-1.5 text-notion-text-secondary hover:bg-notion-bg-hover flex items-center gap-2 text-[13px]"
            >
              <Pencil className="w-3.5 h-3.5" /> Edit
            </button>
            <button
              onClick={() => { setShowMenu(false); onDelete(task._id); }}
              className="w-full text-left px-3 py-1.5 text-notion-red hover:bg-notion-red-bg flex items-center gap-2 text-[13px]"
            >
              <Trash2 className="w-3.5 h-3.5" /> Delete
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default TaskCard;
