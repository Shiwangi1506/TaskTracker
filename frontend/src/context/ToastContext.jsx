import { createContext, useContext, useCallback } from "react";
import toast, { Toaster } from "react-hot-toast";

const ToastContext = createContext(null);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};

export const ToastProvider = ({ children }) => {
  const success = useCallback((message) => {
    toast.success(message, {
      style: {
        background: "#FFFFFF",
        color: "#111827",
        border: "1px solid #E5E7EB",
        fontSize: "14px",
        fontWeight: "500",
        borderRadius: "8px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
      },
      iconTheme: {
        primary: "#22C55E",
        secondary: "#FFFFFF",
      },
    });
  }, []);

  const error = useCallback((message) => {
    toast.error(message, {
      style: {
        background: "#FFFFFF",
        color: "#111827",
        border: "1px solid #E5E7EB",
        fontSize: "14px",
        fontWeight: "500",
        borderRadius: "8px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
      },
      iconTheme: {
        primary: "#EF4444",
        secondary: "#FFFFFF",
      },
    });
  }, []);

  const info = useCallback((message) => {
    toast(message, {
      style: {
        background: "#FFFFFF",
        color: "#111827",
        border: "1px solid #E5E7EB",
        fontSize: "14px",
        fontWeight: "500",
        borderRadius: "8px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
      },
      icon: "ℹ️",
    });
  }, []);

  const showToast = useCallback((message, type = "info") => {
    if (type === "success") success(message);
    else if (type === "error") error(message);
    else info(message);
  }, [success, error, info]);

  return (
    <ToastContext.Provider value={{ showToast, success, error, info }}>
      <Toaster position="top-right" reverseOrder={false} />
      {children}
    </ToastContext.Provider>
  );
};

export default ToastContext;
