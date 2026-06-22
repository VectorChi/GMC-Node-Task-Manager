const express = require('express');
const passport = require('passport');
const rateLimit = require('express-rate-limit');
const authController = require('../controllers/authController');
const verifyToken = require('../middleware/verifyToken');

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  message: { status: 'fail', message: 'Too many login attempts. Please try again in 15 minutes.' },
  standardHeaders: true,
  legacyHeaders: false,
});

// JWT auth
router.post('/signup', authController.signup);
router.post('/login', loginLimiter, authController.login);
router.post('/logout', authController.logout);
router.get('/me', verifyToken, authController.getMe);

// Google OAuth
router.get(
  '/google',
  passport.authenticate('google', { scope: ['profile', 'email'], session: false })
);
router.get(
  '/google/callback',
  passport.authenticate('google', { session: false, failureRedirect: '/api/auth/login-failed' }),
  authController.googleCallback
);
router.get('/login-failed', (req, res) => {
  res.status(401).json({ status: 'fail', message: 'Google authentication failed' });
});

module.exports = router;
