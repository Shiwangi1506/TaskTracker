import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff, ArrowRight, ShieldCheck, Star } from "lucide-react";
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

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 font-sans">
      {/* Left side: Premium illustration and gradients */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-tr from-blue-700 via-indigo-800 to-purple-900 flex-col justify-between p-12 text-white relative overflow-hidden">
        {/* Decorative Grid and Circles */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-blue-500/20 blur-3xl -mr-60 -mt-60"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-indigo-500/20 blur-3xl -ml-60 -mb-60"></div>

        <div className="relative z-10 flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
            <ShieldCheck className="w-5 h-5 text-blue-300" />
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">TaskTracker Pro</span>
        </div>

        <div className="relative z-10 my-auto max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs text-blue-200 font-medium mb-6">
              <Star className="w-3.5 h-3.5 fill-blue-300 text-blue-300" />
              Trusted by 50,000+ creators
            </div>
            <h1 className="text-5xl font-extrabold tracking-tight leading-tight mb-6 bg-gradient-to-r from-white via-slate-100 to-blue-100 bg-clip-text text-transparent">
              Organize your ideas, track goals, work smarter.
            </h1>
            <p className="text-lg text-blue-100/80 leading-relaxed mb-8">
              A premium space designed to streamline projects, automate tracking, and boost collaboration in record time.
            </p>
          </motion.div>

          {/* Testimonial preview */}
          <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-xl p-5">
            <p className="text-sm text-slate-200 italic mb-3">
              "TaskTracker has completely transformed how our team manages sprint cycles. The user experience is incredibly snappy."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-400/30 flex items-center justify-center font-bold text-xs">
                JD
              </div>
              <div>
                <h4 className="text-xs font-semibold">Jameson D.</h4>
                <p className="text-[10px] text-blue-200">Director of Product, Vercel Hub</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-4 text-xs text-blue-200/60">
          <span>© 2026 TaskTracker. All rights reserved.</span>
          <a href="#" className="hover:text-white transition-colors">Security</a>
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
        </div>
      </div>

      {/* Right side: Glassmorphism Login Form */}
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
                Welcome back
              </h2>
              <p className="mt-2.5 text-sm text-slate-500 dark:text-slate-400">
                Don&apos;t have an account?{" "}
                <Link to="/register" className="font-semibold text-blue-600 hover:text-blue-500 transition-colors">
                  Create one for free
                </Link>
              </p>
            </div>

            <div className="mt-8">
              <form className="space-y-6" onSubmit={handleSubmit}>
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
                    autoComplete="current-password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    className="peer w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-3 text-sm text-slate-900 dark:text-white placeholder-transparent pr-11 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 transition-colors bg-transparent"
                  />
                  <label
                    htmlFor="password"
                    className="absolute left-3 top-0 text-sm text-slate-400 transition-all duration-200 pointer-events-none"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <input
                      id="remember_me"
                      name="remember_me"
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="h-4.5 w-4.5 rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 cursor-pointer"
                    />
                    <label htmlFor="remember_me" className="ml-2 block text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
                      Remember me
                    </label>
                  </div>

                  <div className="text-sm">
                    <a href="#" className="font-semibold text-blue-600 hover:text-blue-500 transition-colors">
                      Forgot password?
                    </a>
                  </div>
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
                      Signing in...
                    </span>
                  ) : (
                    <>
                      <span>Sign in to account</span>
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

export default Login;
