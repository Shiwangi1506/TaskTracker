import { useState, useEffect, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  CheckSquare,
  Calendar,
  TrendingUp,
  Settings,
  Search,
  Bell,
  Sun,
  Moon,
  Plus,
  Kanban,
  List,
  Table as TableIcon,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  ChevronDown,
  Inbox,
  AlertTriangle,
  Clock,
  ArrowUpDown,
  LogOut,
  UserCheck
} from "lucide-react";
import { getTasksAPI, createTaskAPI, updateTaskAPI, deleteTaskAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  // Data states
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Layout states
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState("Dashboard"); // "Dashboard" | "My Tasks" | "Completed" | "Calendar" | "Analytics" | "Settings"
  const [viewMode, setViewMode] = useState("board"); // "board" | "list" | "table"
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark" || 
      (!localStorage.getItem("theme") && window.matchMedia("(prefers-color-scheme: dark)").matches);
  });

  // Action states
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  
  // Search & Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [filterPriority, setFilterPriority] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [showNotifications, setShowNotifications] = useState(false);

  // Initialize Theme
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  // Load tasks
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

  // Keyboard shortcut listener (Ctrl + K or / to focus search)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey && e.key === "k") || e.key === "/") {
        const searchInput = document.getElementById("search-input");
        if (searchInput && document.activeElement !== searchInput) {
          e.preventDefault();
          searchInput.focus();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Task Statistics
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === "Completed").length;
    const inProgress = tasks.filter((t) => t.status === "In Progress").length;
    const pending = tasks.filter((t) => t.status === "Pending").length;
    const overdue = tasks.filter(
      (t) => t.dueDate && new Date(t.dueDate) < new Date() && t.status !== "Completed"
    ).length;

    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, completed, inProgress, pending, overdue, completionRate };
  }, [tasks]);

  // Apply Search, Tabs, Filters & Sort
  const processedTasks = useMemo(() => {
    let result = [...tasks];

    // Filter by Active Tab
    if (activeTab === "My Tasks") {
      result = result.filter((t) => t.status !== "Completed");
    } else if (activeTab === "Completed") {
      result = result.filter((t) => t.status === "Completed");
    }

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(query) ||
          t.description?.toLowerCase().includes(query)
      );
    }

    // Filter by Priority
    if (filterPriority !== "All") {
      result = result.filter((t) => t.priority === filterPriority);
    }

    // Filter by Status (if in Dashboard view where board status can be refined)
    if (filterStatus !== "All") {
      result = result.filter((t) => t.status === filterStatus);
    }

    // Sort criteria
    const priorityOrder = { High: 3, Medium: 2, Low: 1 };
    switch (sortBy) {
      case "newest":
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case "oldest":
        result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case "priority":
        result.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
        break;
      case "dueDate":
        result.sort((a, b) => {
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate) - new Date(b.dueDate);
        });
        break;
      default:
        break;
    }

    return result;
  }, [tasks, activeTab, searchQuery, filterPriority, filterStatus, sortBy]);

  // CRUD handlers
  const handleCreateTask = async (taskData) => {
    try {
      const { data } = await createTaskAPI(taskData);
      setTasks((prev) => [data, ...prev]);
      setShowForm(false);
      toast.success("Task created successfully");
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
      toast.success("Task updated successfully");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update task");
    }
  };

  const handleDeleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await deleteTaskAPI(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      toast.success("Task deleted successfully");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete task");
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const { data } = await updateTaskAPI(id, { status: newStatus });
      setTasks((prev) => prev.map((t) => (t._id === data._id ? data : t)));
      toast.success(`Moved to ${newStatus}`);
    } catch (err) {
      toast.error("Failed to update task status");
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

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/login");
  };

  // Helper renderer for priority badge
  const renderPriorityBadge = (p) => {
    const maps = {
      High: "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400 border-red-100 dark:border-red-900/50",
      Medium: "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400 border-amber-100 dark:border-amber-900/50",
      Low: "bg-slate-50 text-slate-700 dark:bg-slate-800 dark:text-slate-400 border-slate-200 dark:border-slate-700"
    };
    return <span className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${maps[p]}`}>{p}</span>;
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">
      
      {/* ===== SIDEBAR ===== */}
      <motion.aside
        animate={{ width: isSidebarCollapsed ? "72px" : "260px" }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="fixed lg:sticky top-0 left-0 h-screen shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col z-30"
      >
        {/* Workspace Brand Header */}
        <div className="h-20 flex items-center justify-between px-5 border-b border-slate-100 dark:border-slate-800 overflow-hidden">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm shrink-0">
              <CheckSquare className="w-5 h-5 text-white" />
            </div>
            {!isSidebarCollapsed && (
              <span className="font-bold tracking-tight text-lg bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent truncate">
                Workspace
              </span>
            )}
          </div>
          <button
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {isSidebarCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </button>
        </div>

        {/* Sidebar Navigation */}
        <div className="flex-1 py-6 px-3 space-y-1.5 overflow-y-auto">
          {[
            { name: "Dashboard", icon: LayoutDashboard },
            { name: "My Tasks", icon: Inbox },
            { name: "Completed", icon: CheckSquare },
            { name: "Calendar", icon: Calendar, badge: "Soon" },
            { name: "Analytics", icon: TrendingUp, badge: "Soon" },
            { name: "Settings", icon: Settings }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.name;
            return (
              <button
                key={tab.name}
                onClick={() => tab.name !== "Calendar" && tab.name !== "Analytics" && setActiveTab(tab.name)}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold relative transition-all ${
                  isActive
                    ? "text-blue-600 bg-blue-50 dark:bg-blue-950/30 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800/80"
                } ${tab.badge ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-accent"
                    className="absolute left-0 w-1 h-3/5 bg-blue-600 rounded-r-full"
                  />
                )}
                <Icon className={`w-5 h-5 shrink-0 ${isActive ? "text-blue-600" : "text-slate-400 dark:text-slate-500"}`} />
                {!isSidebarCollapsed && <span className="truncate text-[15px]">{tab.name}</span>}
                {!isSidebarCollapsed && tab.badge && (
                  <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 font-bold border border-slate-200 dark:border-slate-700">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Sidebar Footer */}
        <div className="p-5 border-t border-slate-100 dark:border-slate-800 space-y-4">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white border-2 border-blue-300/30 dark:border-blue-700/30 flex items-center justify-center text-sm font-extrabold shrink-0 shadow-sm">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            {!isSidebarCollapsed && (
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 truncate">{user?.name}</h4>
                <p className="text-xs text-slate-400 dark:text-slate-500 truncate">{user?.email}</p>
              </div>
            )}
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold rounded-xl text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all cursor-pointer"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            {!isSidebarCollapsed && <span>Log out</span>}
          </button>
        </div>
      </motion.aside>

      {/* ===== MAIN WORKSPACE ===== */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        
        {/* Sticky Top Header */}
        <header className="sticky top-0 z-20 h-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-8 flex items-center justify-between shrink-0">
          {/* Top Bar Left: Search */}
          <div className="flex items-center gap-4 flex-1 max-w-lg">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
              <input
                id="search-input"
                type="text"
                placeholder="Search everything..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-14 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-850 text-base focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:focus:ring-blue-600 transition-colors placeholder-slate-400 dark:placeholder-slate-500"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold bg-slate-200/65 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded-md border border-slate-300/35 dark:border-slate-750">
                /
              </span>
            </div>
          </div>

          {/* Top Bar Right: Settings / Actions */}
          <div className="flex items-center gap-5">
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative cursor-pointer"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-blue-600 rounded-full border-2 border-white dark:border-slate-900"></span>
              </button>
              
              <AnimatePresence>
                {showNotifications && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    className="absolute right-0 mt-3 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-premium-lg p-5 z-40"
                  >
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-405 dark:text-slate-500 mb-4">Notifications</h4>
                    <div className="space-y-4">
                      <div className="flex gap-3 text-sm">
                        <div className="w-2 h-2 mt-1.5 rounded-full bg-blue-600 shrink-0"></div>
                        <div>
                          <p className="font-semibold text-slate-800 dark:text-slate-200">Welcome to TaskTracker Pro!</p>
                          <p className="text-xs text-slate-550 dark:text-slate-400 mt-1 leading-relaxed">Explore Kanban boards, analytics charts, and keyboard shortcuts.</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <div className="h-7 w-px bg-slate-200 dark:bg-slate-800"></div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => { setEditingTask(null); setShowForm(true); }}
              className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm hover:bg-blue-700 transition-all cursor-pointer hover:shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Quick Add</span>
            </motion.button>
          </div>
        </header>

        {/* Scrollable Main Content Space */}
        <div className="flex-1 overflow-y-auto px-8 py-10 lg:px-12 lg:py-12">
          <div className="max-w-7xl mx-auto space-y-10">

            {/* Dashboard Analytics View Section */}
            {activeTab === "Dashboard" && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Workspace Analytics</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">Real-time overview of current productivity performance metrics.</p>
                </div>

                {/* Progress Indicators & Metric Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                  {[
                    { label: "Total Tasks", value: stats.total, color: "from-blue-500 to-indigo-600", desc: "active workspace" },
                    { label: "Pending", value: stats.pending, color: "from-slate-500 to-slate-600", desc: "not started yet" },
                    { label: "In Progress", value: stats.inProgress, color: "from-amber-500 to-amber-600", desc: "currently doing" },
                    { label: "Completed", value: stats.completed, color: "from-emerald-500 to-emerald-600", desc: "closed tasks" },
                    { label: "Overdue", value: stats.overdue, color: "from-rose-500 to-rose-600", desc: "missed deadline" }
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-premium flex flex-col justify-between overflow-hidden relative group transition-all hover:shadow-premium-lg border-slate-200/90 dark:border-slate-800/80"
                    >
                      {/* Hover subtle background color glow */}
                      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-tr opacity-5 group-hover:opacity-10 transition-opacity rounded-bl-full" />
                      
                      <div className="space-y-2.5">
                        <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">{stat.label}</span>
                        <h3 className="text-4xl font-extrabold tracking-tight">{stat.value}</h3>
                      </div>
                      <p className="text-xs text-slate-500 mt-5 truncate">{stat.desc}</p>
                    </div>
                  ))}
                </div>

                {/* Overall completion banner */}
                <div className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-650 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between shadow-premium gap-8">
                  <div className="space-y-3 max-w-md">
                    <h3 className="text-2xl font-bold tracking-tight">Fantastic progress!</h3>
                    <p className="text-blue-100/90 text-sm leading-relaxed">
                      You have completed {stats.completionRate}% of your overall work load. Keep this level up and hit all deadlines.
                    </p>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    {/* Ring indicator */}
                    <div className="relative w-24 h-24 flex items-center justify-center bg-white/10 rounded-full border border-white/20">
                      <span className="text-2xl font-bold">{stats.completionRate}%</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Views Controls Bar */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-premium flex flex-col sm:flex-row items-center justify-between gap-5 border-slate-200/90 dark:border-slate-800/80">
              {/* Left Side: Layout switch tab */}
              <div className="flex bg-slate-100 dark:bg-slate-850 p-1.5 rounded-xl gap-1">
                {[
                  { mode: "board", label: "Board View", icon: Kanban },
                  { mode: "list", label: "List View", icon: List },
                  { mode: "table", label: "Table View", icon: TableIcon }
                ].map((option) => {
                  const Icon = option.icon;
                  const isActive = viewMode === option.mode;
                  return (
                    <button
                      key={option.mode}
                      onClick={() => setViewMode(option.mode)}
                      className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                        isActive
                          ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-white shadow-sm"
                          : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{option.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Right Side: Filters, Sorting */}
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-slate-400" />
                  <select
                    value={filterPriority}
                    onChange={(e) => setFilterPriority(e.target.value)}
                    className="bg-transparent text-sm font-bold text-slate-600 dark:text-slate-350 border-none focus:ring-0 cursor-pointer py-1.5"
                  >
                    <option value="All">All Priorities</option>
                    <option value="Low">Low Priority</option>
                    <option value="Medium">Medium Priority</option>
                    <option value="High">High Priority</option>
                  </select>
                </div>

                <div className="h-5 w-px bg-slate-200 dark:bg-slate-800"></div>

                <div className="flex items-center gap-2">
                  <ArrowUpDown className="w-4 h-4 text-slate-400" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-transparent text-sm font-bold text-slate-600 dark:text-slate-350 border-none focus:ring-0 cursor-pointer py-1.5"
                  >
                    <option value="newest">Sort: Newest</option>
                    <option value="oldest">Sort: Oldest</option>
                    <option value="priority">Sort: Priority</option>
                    <option value="dueDate">Sort: Due Date</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Render loading status */}
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl" />
                ))}
              </div>
            ) : processedTasks.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 border-dashed rounded-2xl p-20 text-center max-w-lg mx-auto shadow-premium">
                <Inbox className="w-14 h-14 text-slate-300 dark:text-slate-600 mx-auto mb-6" />
                <h3 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">No tasks matching current filter</h3>
                <p className="text-base text-slate-500 dark:text-slate-400 mt-3 mb-8 leading-relaxed">
                  Get organized and start by tracking another task. All created elements instantly sync.
                </p>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => { setEditingTask(null); setShowForm(true); }}
                  className="bg-blue-600 text-white px-8 py-3.5 rounded-xl text-base font-bold shadow-sm hover:bg-blue-700 transition-all hover:shadow-md"
                >
                  Create Task
                </motion.button>
              </div>
            ) : (
              <div className="relative">
                {/* 1. KANBAN BOARD VIEW */}
                {viewMode === "board" && (
                  <motion.div
                    key="board-view"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start"
                  >
                    {[
                      { status: "Pending", title: "To Do", bg: "bg-slate-100 dark:bg-slate-900/60" },
                      { status: "In Progress", title: "In Progress", bg: "bg-blue-50/20 dark:bg-slate-900/60" },
                      { status: "Completed", title: "Completed", bg: "bg-emerald-50/10 dark:bg-slate-900/60" }
                    ].map((col) => {
                      const colTasks = processedTasks.filter((t) => t.status === col.status);
                      return (
                        <div
                          key={col.status}
                          className={`rounded-2xl p-6 border border-slate-200 dark:border-slate-800 ${col.bg}`}
                        >
                          <div className="flex items-center justify-between mb-4.5 px-1.5">
                            <div className="flex items-center gap-2.5">
                              <span className="font-bold text-base tracking-tight">{col.title}</span>
                              <span className="text-[11px] px-2 py-0.5 font-semibold text-slate-500 bg-slate-200/50 dark:bg-slate-800 rounded-md">
                                {colTasks.length}
                              </span>
                            </div>
                          </div>

                          <div className="space-y-5 min-h-[300px]">
                            {colTasks.map((task) => (
                              <TaskCard
                                key={task._id}
                                task={task}
                                onEdit={handleEdit}
                                onDelete={handleDeleteTask}
                                onStatusChange={handleStatusChange}
                              />
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </motion.div>
                )}

                {/* 2. LIST VIEW */}
                {viewMode === "list" && (
                  <motion.div
                    key="list-view"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-5"
                  >
                    {processedTasks.map((task) => (
                      <TaskCard
                        key={task._id}
                        task={task}
                        onEdit={handleEdit}
                        onDelete={handleDeleteTask}
                        onStatusChange={handleStatusChange}
                      />
                    ))}
                  </motion.div>
                )}

                {/* 3. TABLE VIEW */}
                {viewMode === "table" && (
                  <motion.div
                    key="table-view"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-premium"
                  >
                    <table className="w-full text-left text-sm border-collapse">
                      <thead>
                        <tr className="bg-slate-50 dark:bg-slate-800/40 border-b border-slate-200 dark:border-slate-800 text-slate-500 font-semibold">
                          <th className="p-5 w-14 text-center">Status</th>
                          <th className="p-5 text-base">Task Name</th>
                          <th className="p-5 text-base">Priority</th>
                          <th className="p-5 text-base">Due Date</th>
                          <th className="p-5 text-base text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {processedTasks.map((task) => (
                          <tr key={task._id} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                            <td className="p-5 text-center">
                              <input
                                type="checkbox"
                                checked={task.status === "Completed"}
                                onChange={() => handleStatusChange(task._id, task.status === "Completed" ? "Pending" : "Completed")}
                                className="h-5 w-5 rounded border-slate-350 dark:border-slate-700 text-blue-600 focus:ring-blue-500 cursor-pointer"
                              />
                            </td>
                            <td className="p-5">
                              <span className={`text-base font-bold ${task.status === "Completed" ? "line-through text-slate-400" : "text-slate-900 dark:text-slate-100"}`}>
                                {task.title}
                              </span>
                              {task.description && (
                                <p className="text-xs text-slate-400 mt-0.5 truncate max-w-md">{task.description}</p>
                              )}
                            </td>
                            <td className="p-5">{renderPriorityBadge(task.priority)}</td>
                            <td className="p-5 text-slate-500 dark:text-slate-400 text-sm font-semibold">
                              {task.dueDate ? new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "No deadline"}
                            </td>
                            <td className="p-5 text-right">
                              <div className="inline-flex gap-2">
                                <button
                                  onClick={() => handleEdit(task)}
                                  className="text-sm font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 px-4 py-2 rounded-lg transition-colors"
                                >
                                  Edit
                                </button>
                                <button
                                  onClick={() => handleDeleteTask(task._id)}
                                  className="text-sm font-bold bg-red-50 dark:bg-red-950/20 text-red-600 hover:bg-red-100 dark:hover:bg-red-950/40 px-4 py-2 rounded-lg transition-colors"
                                >
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </motion.div>
                )}
              </div>
            )}

          </div>
        </div>
      </div>

      {/* Quick Add Form Modal */}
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
