import axios from "axios";

/**
 * Axios instance configured with the API base URL.
 * Automatically attaches JWT token from localStorage to every request.
 */
const API = axios.create({
  baseURL: "/api",
});

// Request interceptor: attach auth token to headers
API.interceptors.request.use(
  (config) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user?.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: handle 401 globally (expired/invalid token)
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// ===== Auth API =====
export const registerAPI = (userData) => API.post("/auth/register", userData);
export const loginAPI = (userData) => API.post("/auth/login", userData);

// ===== Task API =====
export const getTasksAPI = () => API.get("/tasks");
export const createTaskAPI = (taskData) => API.post("/tasks", taskData);
export const updateTaskAPI = (id, taskData) => API.put(`/tasks/${id}`, taskData);
export const deleteTaskAPI = (id) => API.delete(`/tasks/${id}`);

export default API;
