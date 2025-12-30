// routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { register, login,getUser,logout } = require('../controllers/authController');
const authMiddleware = require('../Middleware/authMiddleware');

// Register route
router.post('/register', register);

// Login route
router.post('/login', login);
router.post('/logout',logout); 
module.exports = router;
