import { useState } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";

const TaskForm = ({ task, onSubmit, onClose }) => {
  const isEditing = !!task;

  const [formData, setFormData] = useState({
    title: task?.title || "",
    description: task?.description || "",
    status: task?.status || "Pending",
    priority: task?.priority || "Medium",
    dueDate: task?.dueDate ? task.dueDate.split("T")[0] : "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await onSubmit({ ...formData, dueDate: formData.dueDate || null });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh]">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/30"
        onClick={onClose}
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, y: -10, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.98 }}
        transition={{ duration: 0.15 }}
        className="relative z-10 bg-notion-bg w-full max-w-[520px] rounded-lg shadow-xl border border-notion-border mx-4"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-notion-border-light">
          <span className="text-sm font-medium text-notion-text">
            {isEditing ? "Edit task" : "New task"}
          </span>
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-notion-bg-hover text-notion-icon transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {/* Title */}
          <input
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            placeholder="Task name"
            required
            autoFocus
            className="w-full text-lg font-semibold text-notion-text placeholder:text-notion-text-muted focus:outline-none bg-transparent"
          />

          {/* Description */}
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Add a description..."
            rows={3}
            className="w-full text-sm text-notion-text placeholder:text-notion-text-muted focus:outline-none bg-transparent resize-none leading-relaxed"
          />

          {/* Properties */}
          <div className="space-y-3 pt-2 border-t border-notion-border-light">
            <div className="flex items-center gap-3">
              <label className="text-sm text-notion-text-secondary w-20 shrink-0">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="flex-1 px-2.5 py-1.5 border border-notion-border rounded text-sm text-notion-text bg-notion-bg focus:outline-none focus:ring-2 focus:ring-notion-blue/20 cursor-pointer"
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div className="flex items-center gap-3">
              <label className="text-sm text-notion-text-secondary w-20 shrink-0">Priority</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="flex-1 px-2.5 py-1.5 border border-notion-border rounded text-sm text-notion-text bg-notion-bg focus:outline-none focus:ring-2 focus:ring-notion-blue/20 cursor-pointer"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
            <div className="flex items-center gap-3">
              <label className="text-sm text-notion-text-secondary w-20 shrink-0">Due date</label>
              <input
                name="dueDate"
                type="date"
                value={formData.dueDate}
                onChange={handleChange}
                className="flex-1 px-2.5 py-1.5 border border-notion-border rounded text-sm text-notion-text bg-notion-bg focus:outline-none focus:ring-2 focus:ring-notion-blue/20"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-2 pt-3 border-t border-notion-border-light">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 text-sm text-notion-text-secondary hover:bg-notion-bg-hover rounded transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-3 py-1.5 bg-notion-blue text-white text-sm font-medium rounded hover:bg-notion-blue/90 disabled:opacity-60 transition-colors min-w-[80px] flex justify-center"
            >
              {isLoading ? "Saving..." : isEditing ? "Save" : "Create"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default TaskForm;
