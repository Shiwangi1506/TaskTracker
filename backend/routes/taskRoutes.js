const express = require("express");
const router = express.Router();
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");
const { protect } = require("../middleware/authMiddleware");

/**
 * Task Routes - All routes are protected (require authentication)
 * GET    /api/tasks     - Get all tasks for logged-in user
 * POST   /api/tasks     - Create a new task
 * PUT    /api/tasks/:id - Update a task
 * DELETE /api/tasks/:id - Delete a task
 */
router.route("/").get(protect, getTasks).post(protect, createTask);
router.route("/:id").put(protect, updateTask).delete(protect, deleteTask);

module.exports = router;
