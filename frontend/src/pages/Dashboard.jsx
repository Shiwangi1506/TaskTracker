import { useState, useEffect, useMemo, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  Plus,
  Menu,
  X,
  LayoutDashboard,
  Inbox,
  CheckCircle,
  Clock,
  LogOut,
  Settings,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import { getTasksAPI, createTaskAPI, updateTaskAPI, deleteTaskAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const toast = useToast();

  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterPriority, setFilterPriority] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState("all");

  const fetchTasks = useCallback(async () => {
    try {
      const { data } = await getTasksAPI();
      setTasks(data);
    } catch (err) {
      toast.error("Failed to load tasks");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === "Completed").length;
    const inProgress = tasks.filter((t) => t.status === "In Progress").length;
    const pending = tasks.filter((t) => t.status === "Pending").length;
    const overdue = tasks.filter(
      (t) => t.dueDate && new Date(t.dueDate) < new Date() && t.status !== "Completed"
    ).length;
    return { total, completed, inProgress, pending, overdue };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    // Apply view-based filter
    if (activeView === "pending") result = result.filter((t) => t.status === "Pending");
    else if (activeView === "inprogress") result = result.filter((t) => t.status === "In Progress");
    else if (activeView === "completed") result = result.filter((t) => t.status === "Completed");

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (t) => t.title.toLowerCase().includes(query) || t.description?.toLowerCase().includes(query)
      );
    }
    if (filterStatus !== "All") result = result.filter((t) => t.status === filterStatus);
    if (filterPriority !== "All") result = result.filter((t) => t.priority === filterPriority);

    const priorityOrder = { High: 3, Medium: 2, Low: 1 };
    switch (sortBy) {
      case "newest":
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case "oldest":
        result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case "dueDate":
        result.sort((a, b) => {
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate) - new Date(b.dueDate);
        });
        break;
      case "priority":
        result.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
        break;
      default:
        break;
    }
    return result;
  }, [tasks, searchQuery, filterStatus, filterPriority, sortBy, activeView]);

  // CRUD
  const handleCreateTask = async (taskData) => {
    try {
      const { data } = await createTaskAPI(taskData);
      setTasks((prev) => [data, ...prev]);
      setShowForm(false);
      toast.success("Task created");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create task");
    }
  };

  const handleUpdateTask = async (taskData) => {
    try {
      const { data } = await updateTaskAPI(editingTask._id, taskData);
      setTasks((prev) => prev.map((t) => (t._id === data._id ? data : t)));
      setEditingTask(null);
      setShowForm(false);
      toast.success("Task updated");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update task");
    }
  };

  const handleDeleteTask = async (id) => {
    if (!window.confirm("Delete this task? This can't be undone.")) return;
    try {
      await deleteTaskAPI(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      toast.success("Task deleted");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete task");
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const { data } = await updateTaskAPI(id, { status: newStatus });
      setTasks((prev) => prev.map((t) => (t._id === data._id ? data : t)));
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  const sidebarLinks = [
    { id: "all", label: "All Tasks", icon: LayoutDashboard, count: stats.total },
    { id: "pending", label: "Pending", icon: Inbox, count: stats.pending },
    { id: "inprogress", label: "In Progress", icon: Clock, count: stats.inProgress },
    { id: "completed", label: "Completed", icon: CheckCircle, count: stats.completed },
  ];

  return (
    <div className="min-h-screen flex bg-notion-bg text-notion-text">

      {/* ===== SIDEBAR ===== */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 z-40 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-[240px] bg-notion-sidebar flex flex-col
        border-r border-notion-border
        transition-transform duration-200
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}>
        {/* Sidebar Header */}
        <div className="h-11 flex items-center justify-between px-3 border-b border-notion-border-light">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-5 h-5 rounded bg-notion-text flex items-center justify-center text-white text-[10px] font-bold shrink-0">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <span className="text-sm font-medium truncate">{user?.name}&apos;s Tasks</span>
            <ChevronDown className="w-3 h-3 text-notion-icon shrink-0" />
          </div>
          <button className="lg:hidden p-1 hover:bg-notion-bg-hover rounded" onClick={() => setIsSidebarOpen(false)}>
            <X className="w-4 h-4 text-notion-icon" />
          </button>
        </div>

        {/* Nav Links */}
        <div className="flex-1 overflow-y-auto py-2 px-2 space-y-0.5">
          <button
            onClick={() => { setSearchQuery(""); document.getElementById("search-input")?.focus(); }}
            className="w-full flex items-center gap-2.5 px-2 py-1 rounded text-notion-text-secondary hover:bg-notion-bg-hover text-sm transition-colors"
          >
            <Search className="w-4 h-4 text-notion-icon" />
            <span>Search</span>
          </button>
          <button
            onClick={() => { setEditingTask(null); setShowForm(true); }}
            className="w-full flex items-center gap-2.5 px-2 py-1 rounded text-notion-text-secondary hover:bg-notion-bg-hover text-sm transition-colors"
          >
            <Sparkles className="w-4 h-4 text-notion-icon" />
            <span>New Task</span>
          </button>

          <div className="pt-4 pb-1 px-2">
            <span className="text-[11px] font-medium text-notion-text-muted uppercase tracking-wider">Workspace</span>
          </div>

          {sidebarLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeView === link.id;
            return (
              <button
                key={link.id}
                onClick={() => { setActiveView(link.id); setIsSidebarOpen(false); }}
                className={`w-full flex items-center gap-2.5 px-2 py-1 rounded text-sm transition-colors ${
                  isActive
                    ? "bg-notion-bg-hover text-notion-text font-medium"
                    : "text-notion-text-secondary hover:bg-notion-bg-hover"
                }`}
              >
                <Icon className="w-4 h-4 text-notion-icon" />
                <span className="flex-1 text-left">{link.label}</span>
                {link.count > 0 && (
                  <span className="text-[11px] text-notion-text-muted">{link.count}</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Sidebar Footer */}
        <div className="px-2 py-2 border-t border-notion-border-light space-y-0.5">
          <button className="w-full flex items-center gap-2.5 px-2 py-1 rounded text-notion-text-secondary hover:bg-notion-bg-hover text-sm transition-colors">
            <Settings className="w-4 h-4 text-notion-icon" />
            <span>Settings</span>
          </button>
          <button
            onClick={logout}
            className="w-full flex items-center gap-2.5 px-2 py-1 rounded text-notion-text-secondary hover:bg-notion-bg-hover hover:text-notion-red text-sm transition-colors"
          >
            <LogOut className="w-4 h-4 text-notion-icon" />
            <span>Log out</span>
          </button>
        </div>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden min-w-0">

        {/* Top Bar */}
        <div className="h-11 flex items-center gap-2 px-3 border-b border-notion-border-light shrink-0">
          <button
            className="lg:hidden p-1 hover:bg-notion-bg-hover rounded"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu className="w-4 h-4 text-notion-icon" />
          </button>
          <span className="text-sm text-notion-text-secondary">
            {activeView === "all" && "All Tasks"}
            {activeView === "pending" && "Pending"}
            {activeView === "inprogress" && "In Progress"}
            {activeView === "completed" && "Completed"}
          </span>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-[900px] mx-auto px-6 lg:px-16 py-10">

            {/* Page Title */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="mb-8"
            >
              <h1 className="text-[40px] font-bold tracking-tight leading-tight text-notion-text">
                {activeView === "all" && "All Tasks"}
                {activeView === "pending" && "Pending"}
                {activeView === "inprogress" && "In Progress"}
                {activeView === "completed" && "Completed"}
              </h1>
              <p className="text-notion-text-secondary mt-1">
                {stats.total} tasks · {stats.completed} completed · {stats.overdue > 0 ? `${stats.overdue} overdue` : "none overdue"}
              </p>
            </motion.div>

            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row gap-2 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-notion-icon" />
                <input
                  id="search-input"
                  type="text"
                  placeholder="Type to search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 bg-notion-bg border border-notion-border rounded text-sm text-notion-text placeholder:text-notion-text-muted focus:outline-none focus:ring-2 focus:ring-notion-blue/20 focus:border-notion-blue transition-colors"
                />
              </div>
              <div className="flex gap-2">
                <select
                  value={filterPriority}
                  onChange={(e) => setFilterPriority(e.target.value)}
                  className="px-2.5 py-1.5 border border-notion-border rounded text-sm text-notion-text bg-notion-bg focus:outline-none focus:ring-2 focus:ring-notion-blue/20 cursor-pointer"
                >
                  <option value="All">Priority</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-2.5 py-1.5 border border-notion-border rounded text-sm text-notion-text bg-notion-bg focus:outline-none focus:ring-2 focus:ring-notion-blue/20 cursor-pointer"
                >
                  <option value="newest">Newest</option>
                  <option value="oldest">Oldest</option>
                  <option value="dueDate">Due Date</option>
                  <option value="priority">Priority</option>
                </select>
                <button
                  onClick={() => { setEditingTask(null); setShowForm(true); }}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-notion-blue text-white text-sm font-medium rounded hover:bg-notion-blue/90 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" />
                  New
                </button>
              </div>
            </div>

            {/* Task List */}
            {isLoading ? (
              <div className="space-y-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="h-16 bg-notion-bg-hover rounded animate-pulse" />
                ))}
              </div>
            ) : filteredTasks.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="py-16 flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 bg-notion-bg-hover rounded-full flex items-center justify-center mb-4">
                  <Inbox className="w-6 h-6 text-notion-text-muted" />
                </div>
                <p className="text-notion-text font-medium mb-1">No tasks here yet</p>
                <p className="text-sm text-notion-text-secondary mb-5 max-w-xs">
                  {searchQuery || filterPriority !== "All"
                    ? "Try adjusting your search or filters."
                    : "Create your first task to get started."}
                </p>
                <button
                  onClick={() => { setEditingTask(null); setShowForm(true); }}
                  className="text-sm text-notion-blue hover:underline cursor-pointer"
                >
                  + New task
                </button>
              </motion.div>
            ) : (
              <div className="space-y-0.5">
                <AnimatePresence>
                  {filteredTasks.map((task) => (
                    <TaskCard
                      key={task._id}
                      task={task}
                      onEdit={handleEdit}
                      onDelete={handleDeleteTask}
                      onStatusChange={handleStatusChange}
                    />
                  ))}
                </AnimatePresence>
              </div>
            )}

          </div>
        </div>
      </main>

      {/* Mobile FAB */}
      <button
        onClick={() => { setEditingTask(null); setShowForm(true); }}
        className="sm:hidden fixed bottom-5 right-5 w-11 h-11 bg-notion-blue text-white rounded-full flex items-center justify-center shadow-lg z-30 active:scale-95 transition-transform"
      >
        <Plus className="w-5 h-5" />
      </button>

      {/* Task Form Modal */}
      <AnimatePresence>
        {showForm && (
          <TaskForm
            task={editingTask}
            onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
            onClose={handleCloseForm}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
