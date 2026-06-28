const express = require("express");
const router = express.Router();
const { registerUser, loginUser } = require("../controllers/authController");

/**
 * Auth Routes
 * POST /api/auth/register - Register a new user
 * POST /api/auth/login    - Login and get JWT token
 */
router.post("/register", registerUser);
router.post("/login", loginUser);

module.exports = router;
