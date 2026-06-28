import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff, ArrowRight, ShieldCheck, Sparkles, CheckCircle } from "lucide-react";
import { registerAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      toast.error("Please fill in all fields");
      return;
    }
    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setIsLoading(true);
    try {
      const { data } = await registerAPI({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });
      login(data);
      toast.success("Account created successfully!");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setIsLoading(false);
    }
  };

  const highlights = [
    "Kanban, List, and Table views",
    "Real-time analytics & overdue tracking",
    "Priority flags, deadlines, and smart filters",
  ];

  const inputClass =
    "w-full rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-3.5 text-base text-slate-900 dark:text-white focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/25 transition-all bg-transparent placeholder-slate-400 dark:placeholder-slate-500";

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 font-sans flex-row-reverse">
      {/* ── Right Panel (Decorative) ── */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-indigo-900 via-slate-900 to-blue-900 flex-col justify-between p-14 text-white relative overflow-hidden">
        {/* Backgrounds */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-blue-500/20 blur-3xl -ml-60 -mt-60" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-indigo-500/20 blur-3xl -mr-60 -mb-60" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
            <ShieldCheck className="w-6 h-6 text-indigo-300" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
            TaskTracker Pro
          </span>
        </div>

        {/* Hero copy */}
        <div className="relative z-10 my-auto max-w-lg space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-sm text-indigo-200 font-medium">
              <Sparkles className="w-4 h-4 text-indigo-300 animate-pulse" />
              Start scaling your output
            </div>

            <h1 className="text-5xl font-extrabold tracking-tight leading-tight bg-gradient-to-r from-white via-slate-100 to-indigo-100 bg-clip-text text-transparent">
              Designed for high performance teams.
            </h1>

            <p className="text-lg text-indigo-100/80 leading-relaxed">
              Experience the productivity tool built for builders. Keep tabs on statuses, assign priorities, manage due dates, and monitor analytics.
            </p>

            {/* Highlights */}
            <ul className="space-y-3">
              {highlights.map((h) => (
                <li key={h} className="flex items-center gap-3 text-base text-indigo-100/90">
                  <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                  {h}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { val: "50K+", label: "Users" },
              { val: "99.9%", label: "Uptime" },
              { val: "4.9★", label: "Rating" },
            ].map((s) => (
              <div key={s.label} className="bg-white/8 border border-white/10 rounded-2xl p-4 text-center">
                <div className="text-2xl font-extrabold">{s.val}</div>
                <div className="text-xs text-indigo-300 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center gap-5 text-sm text-indigo-200/60">
          <span>© 2026 TaskTracker</span>
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Security</a>
        </div>
      </div>

      {/* ── Left Panel: Register Form ── */}
      <div className="flex-1 flex flex-col justify-center py-14 px-6 sm:px-10 lg:px-16 xl:px-24">
        {/* Mobile logo */}
        <div className="flex items-center gap-3 mb-10 lg:hidden justify-center">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-md">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            TaskTracker Pro
          </span>
        </div>

        <div className="mx-auto w-full max-w-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="bg-white dark:bg-slate-900/70 dark:backdrop-blur-lg border border-slate-200 dark:border-slate-800 p-10 rounded-3xl shadow-xl"
          >
            {/* Heading */}
            <div className="mb-8">
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Create account ✨
              </h2>
              <p className="mt-2 text-base text-slate-500 dark:text-slate-400">
                Already have an account?{" "}
                <Link to="/login" className="font-bold text-blue-600 hover:text-blue-500 transition-colors">
                  Log in here
                </Link>
              </p>
            </div>

            {/* Form */}
            <form className="space-y-5" onSubmit={handleSubmit}>
              {/* Name */}
              <div className="space-y-2">
                <label htmlFor="name" className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Jane Smith"
                  className={inputClass}
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className={inputClass}
                />
              </div>

              {/* Password */}
              <div className="space-y-2">
                <label htmlFor="password" className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                  Password <span className="text-slate-400 font-normal">(min 6 chars)</span>
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••••"
                    className={`${inputClass} pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <label htmlFor="confirmPassword" className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                  Confirm password
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••••"
                    className={`${inputClass} pr-12`}
                  />
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.015, boxShadow: "0 8px 30px rgba(37, 99, 235, 0.35)" }}
                whileTap={{ scale: 0.985 }}
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2.5 py-4 px-6 border border-transparent rounded-xl text-base font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all cursor-pointer shadow-sm mt-3"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2.5">
                    <svg className="w-5 h-5 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l-3-3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Creating account...
                  </span>
                ) : (
                  <>
                    <span>Get started for free</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </motion.button>

              <p className="text-center text-xs text-slate-400 dark:text-slate-500 mt-2">
                By signing up, you agree to our{" "}
                <a href="#" className="text-blue-600 hover:underline">Terms of Service</a>{" "}
                and{" "}
                <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Register;
