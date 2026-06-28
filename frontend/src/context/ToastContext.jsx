import { createContext, useContext, useState, useCallback } from "react";

/**
 * ToastContext provides app-wide toast notification functionality.
 * Supports success, error, and info toast types with auto-dismiss.
 */
const ToastContext = createContext(null);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};

let toastId = 0;

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  /**
   * Show a toast notification.
   * @param {string} message - The message to display
   * @param {string} type - Toast type: "success" | "error" | "info"
   * @param {number} duration - Auto-dismiss duration in ms (default: 3500)
   */
  const showToast = useCallback((message, type = "info", duration = 3500) => {
    const id = ++toastId;
    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  const success = useCallback(
    (message) => showToast(message, "success"),
    [showToast]
  );
  const error = useCallback(
    (message) => showToast(message, "error"),
    [showToast]
  );
  const info = useCallback(
    (message) => showToast(message, "info"),
    [showToast]
  );

  return (
    <ToastContext.Provider value={{ showToast, success, error, info }}>
      {children}
      {/* Render toast container */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast toast-${toast.type}`}>
            <span>
              {toast.type === "success" && "✓"}
              {toast.type === "error" && "✕"}
              {toast.type === "info" && "ℹ"}
            </span>
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export default ToastContext;
