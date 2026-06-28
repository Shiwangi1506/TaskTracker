import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff, ArrowRight, ShieldCheck, Star, CheckCircle } from "lucide-react";
import { loginAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      toast.error("Please fill in all fields");
      return;
    }
    setIsLoading(true);
    try {
      const { data } = await loginAPI(formData);
      login(data);
      toast.success(`Welcome back, ${data.name}!`);
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  const features = [
    "Kanban board with drag-and-drop",
    "Real-time analytics dashboard",
    "Smart priority & deadline tracking",
  ];

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 font-sans">
      {/* ── Left Panel ── */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-tr from-blue-700 via-indigo-800 to-purple-900 flex-col justify-between p-14 text-white relative overflow-hidden">
        {/* Decorative backgrounds */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-blue-500/20 blur-3xl -mr-60 -mt-60" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-indigo-500/20 blur-3xl -ml-60 -mb-60" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
            <ShieldCheck className="w-6 h-6 text-blue-300" />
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
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-sm text-blue-200 font-medium">
              <Star className="w-4 h-4 fill-blue-300 text-blue-300" />
              Trusted by 50,000+ creators
            </div>

            <h1 className="text-5xl font-extrabold tracking-tight leading-tight bg-gradient-to-r from-white via-slate-100 to-blue-100 bg-clip-text text-transparent">
              Organize ideas, track goals, work smarter.
            </h1>

            <p className="text-lg text-blue-100/80 leading-relaxed">
              A premium workspace designed to streamline projects, automate tracking, and boost team collaboration.
            </p>

            {/* Feature bullets */}
            <ul className="space-y-3">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-base text-blue-100/90">
                  <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Testimonial */}
          <div className="bg-white/8 border border-white/12 backdrop-blur-md rounded-2xl p-6 space-y-4">
            <p className="text-base text-slate-200 italic leading-relaxed">
              "TaskTracker has completely transformed how our team manages sprint cycles. The experience is incredibly snappy and intuitive."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-400/30 flex items-center justify-center font-bold text-sm">
                JD
              </div>
              <div>
                <h4 className="text-sm font-semibold">Jameson D.</h4>
                <p className="text-xs text-blue-300">Director of Product, Vercel Hub</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center gap-5 text-sm text-blue-200/60">
          <span>© 2026 TaskTracker</span>
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Security</a>
        </div>
      </div>

      {/* ── Right Panel: Login Form ── */}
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
                Welcome back 👋
              </h2>
              <p className="mt-2 text-base text-slate-500 dark:text-slate-400">
                Don&apos;t have an account?{" "}
                <Link to="/register" className="font-bold text-blue-600 hover:text-blue-500 transition-colors">
                  Create one for free
                </Link>
              </p>
            </div>

            {/* Form */}
            <form className="space-y-6" onSubmit={handleSubmit}>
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
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-3.5 text-base text-slate-900 dark:text-white focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/25 transition-all bg-transparent placeholder-slate-400 dark:placeholder-slate-500"
                />
              </div>

              {/* Password */}
              <div className="space-y-2">
                <label htmlFor="password" className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••••"
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-3.5 text-base text-slate-900 dark:text-white focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/25 transition-all bg-transparent pr-12 placeholder-slate-400 dark:placeholder-slate-500"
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

              {/* Remember me + Forgot */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <input
                    id="remember_me"
                    name="remember_me"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-5 w-5 rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 cursor-pointer"
                  />
                  <label htmlFor="remember_me" className="text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
                    Remember me
                  </label>
                </div>

                <a href="#" className="text-sm font-bold text-blue-600 hover:text-blue-500 transition-colors">
                  Forgot password?
                </a>
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.015, boxShadow: "0 8px 30px rgba(37, 99, 235, 0.35)" }}
                whileTap={{ scale: 0.985 }}
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2.5 py-4 px-6 border border-transparent rounded-xl text-base font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all cursor-pointer shadow-sm mt-2"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2.5">
                    <svg className="w-5 h-5 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l-3-3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Signing in...
                  </span>
                ) : (
                  <>
                    <span>Sign in to account</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Login;
