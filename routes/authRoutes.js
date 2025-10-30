const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const auth = require('../middleware/auth');
const {
    registerValidation,
    loginValidation,
    checkUserValidation
} = require('../middleware/validators/authValidator');
const {
    registerLimiter,
    loginLimiter,
    checkUserLimiter
} = require('../middleware/rateLimiter');

// Register new user
router.post('/register', registerLimiter, registerValidation, authController.register);

// Login user
router.post('/login', loginLimiter, loginValidation, authController.login);

// Get current user (protected route)
router.get('/me', auth, authController.getCurrentUser);

// Debug endpoint to check if a user exists (rate-limited)
router.get('/check-user/:email', checkUserLimiter, checkUserValidation, authController.checkUserExists);

module.exports = router;
