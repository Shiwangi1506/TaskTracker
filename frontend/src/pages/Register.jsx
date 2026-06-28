import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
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
      toast.success("Account created!");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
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
          Create your free TaskTracker account
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            name="name"
            type="text"
            placeholder="Enter your name..."
            required
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-notion-bg border border-notion-border rounded text-sm text-notion-text placeholder:text-notion-text-muted focus:outline-none focus:ring-2 focus:ring-notion-blue/30 focus:border-notion-blue transition-colors"
          />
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
          <input
            name="password"
            type="password"
            placeholder="Create a password..."
            required
            autoComplete="new-password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-notion-bg border border-notion-border rounded text-sm text-notion-text placeholder:text-notion-text-muted focus:outline-none focus:ring-2 focus:ring-notion-blue/30 focus:border-notion-blue transition-colors"
          />
          <input
            name="confirmPassword"
            type="password"
            placeholder="Confirm your password..."
            required
            autoComplete="new-password"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-notion-bg border border-notion-border rounded text-sm text-notion-text placeholder:text-notion-text-muted focus:outline-none focus:ring-2 focus:ring-notion-blue/30 focus:border-notion-blue transition-colors"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2 bg-notion-blue text-white text-sm font-medium rounded hover:bg-notion-blue/90 focus:outline-none disabled:opacity-60 transition-colors cursor-pointer"
          >
            {isLoading ? "Creating account..." : "Continue"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <span className="text-sm text-notion-text-secondary">
            Already have an account?{" "}
            <Link to="/login" className="text-notion-blue hover:underline">
              Log in
            </Link>
          </span>
        </div>

        <p className="text-[11px] text-notion-text-muted text-center mt-10 leading-relaxed">
          By creating an account, you agree to our Terms &amp; Privacy Policy.
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
