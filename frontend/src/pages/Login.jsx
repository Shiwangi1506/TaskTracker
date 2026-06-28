import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { loginAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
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
    <div className="min-h-screen flex items-center justify-center bg-notion-bg">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-[340px] px-4"
      >
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <svg className="w-8 h-8" viewBox="0 0 120 120" fill="none">
            <rect width="120" height="120" rx="4" fill="#000" />
            <path d="M25 90V30h12l28 40V30h12v60H65L37 50v40H25z" fill="#fff" />
          </svg>
          <span className="text-xl font-bold tracking-tight text-notion-text">TaskTracker</span>
        </div>

        <h1 className="text-[28px] font-bold text-notion-text text-center mb-1 tracking-tight leading-tight">
          Think it. Make it.
        </h1>
        <p className="text-notion-text-secondary text-center mb-8 text-[15px]">
          Log in to your TaskTracker account
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <input
              name="email"
              type="email"
              placeholder="Enter your email address..."
              required
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-notion-bg border border-notion-border rounded text-sm text-notion-text placeholder:text-notion-text-muted focus:outline-none focus:ring-2 focus:ring-notion-blue/30 focus:border-notion-blue transition-colors"
            />
          </div>
          <div>
            <input
              name="password"
              type="password"
              placeholder="Enter your password..."
              required
              autoComplete="current-password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-notion-bg border border-notion-border rounded text-sm text-notion-text placeholder:text-notion-text-muted focus:outline-none focus:ring-2 focus:ring-notion-blue/30 focus:border-notion-blue transition-colors"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2 bg-notion-blue text-white text-sm font-medium rounded hover:bg-notion-blue/90 focus:outline-none disabled:opacity-60 transition-colors cursor-pointer"
          >
            {isLoading ? "Logging in..." : "Continue with email"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <span className="text-sm text-notion-text-secondary">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="text-notion-blue hover:underline">
              Sign up
            </Link>
          </span>
        </div>

        <p className="text-[11px] text-notion-text-muted text-center mt-10 leading-relaxed">
          Your tasks, your way. Organize everything in one place.
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
