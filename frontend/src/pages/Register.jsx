import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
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

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 font-sans flex-row-reverse">
      {/* Left side: Premium illustration and gradients */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-indigo-900 via-slate-900 to-blue-900 flex-col justify-between p-12 text-white relative overflow-hidden">
        {/* Decorative Grid and Circles */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-blue-500/20 blur-3xl -ml-60 -mt-60"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-indigo-500/20 blur-3xl -mr-60 -mb-60"></div>

        <div className="relative z-10 flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
            <ShieldCheck className="w-5 h-5 text-indigo-300" />
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">TaskTracker Pro</span>
        </div>

        <div className="relative z-10 my-auto max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs text-indigo-200 font-medium mb-6">
              <Sparkles className="w-3.5 h-3.5 text-indigo-300 animate-pulse" />
              Start scaling your output
            </div>
            <h1 className="text-5xl font-extrabold tracking-tight leading-tight mb-6 bg-gradient-to-r from-white via-slate-100 to-indigo-100 bg-clip-text text-transparent">
              Designed for high performance.
            </h1>
            <p className="text-lg text-indigo-100/80 leading-relaxed mb-8">
              Experience the layout built for builders. Keep tabs on statuses, assign priorities, manage due dates, and monitor team analytics.
            </p>
          </motion.div>
        </div>

        <div className="relative z-10 flex items-center gap-4 text-xs text-indigo-200/60">
          <span>© 2026 TaskTracker. All rights reserved.</span>
          <a href="#" className="hover:text-white transition-colors">Security</a>
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
        </div>
      </div>

      {/* Right side: Glassmorphism Register Form */}
      <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-20 xl:px-24">
        {/* Mobile Header */}
        <div className="flex items-center gap-2 mb-8 lg:hidden justify-center">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shadow-md">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">TaskTracker Pro</span>
        </div>

        <div className="mx-auto w-full max-w-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="bg-white dark:bg-slate-900/60 dark:backdrop-blur-lg border border-slate-200 dark:border-slate-800 p-8 sm:p-10 rounded-2xl shadow-premium-card"
          >
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Create account
              </h2>
              <p className="mt-2.5 text-sm text-slate-500 dark:text-slate-400">
                Already have an account?{" "}
                <Link to="/login" className="font-semibold text-blue-600 hover:text-blue-500 transition-colors">
                  Log in here
                </Link>
              </p>
            </div>

            <div className="mt-8">
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="relative">
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder=" "
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="peer w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-3 text-sm text-slate-900 dark:text-white placeholder-transparent focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 transition-colors bg-transparent"
                  />
                  <label
                    htmlFor="name"
                    className="absolute left-3 top-0 text-sm text-slate-400 transition-all duration-200 pointer-events-none"
                  >
                    Full name
                  </label>
                </div>

                <div className="relative">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder=" "
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="peer w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-3 text-sm text-slate-900 dark:text-white placeholder-transparent focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 transition-colors bg-transparent"
                  />
                  <label
                    htmlFor="email"
                    className="absolute left-3 top-0 text-sm text-slate-400 transition-all duration-200 pointer-events-none"
                  >
                    Email address
                  </label>
                </div>

                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder=" "
                    autoComplete="new-password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    className="peer w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-3 text-sm text-slate-900 dark:text-white placeholder-transparent pr-11 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 transition-colors bg-transparent"
                  />
                  <label
                    htmlFor="password"
                    className="absolute left-3 top-0 text-sm text-slate-400 transition-all duration-200 pointer-events-none"
                  >
                    Password (min 6 chars)
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                <div className="relative">
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    placeholder=" "
                    autoComplete="new-password"
                    required
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="peer w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-3 text-sm text-slate-900 dark:text-white placeholder-transparent pr-11 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 transition-colors bg-transparent"
                  />
                  <label
                    htmlFor="confirmPassword"
                    className="absolute left-3 top-0 text-sm text-slate-400 transition-all duration-200 pointer-events-none"
                  >
                    Confirm password
                  </label>
                </div>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all cursor-pointer"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <svg className="w-4 h-4 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l-3-3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                      Creating account...
                    </span>
                  ) : (
                    <>
                      <span>Get started</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Register;
