const express = require('express');
const { body } = require('express-validator');
const authController = require('../controllers/authController');
const validateRequest = require('../middleware/validationMiddleware');
const router = express.Router();

// Validation and sanitization
const registerValidation = [
  body('email').isEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 8 }).withMessage('Password minimum 8 chars'),
  body('full_name').notEmpty().withMessage('Full name required'),
  body('gender').isIn(['m', 'f', 'o']).withMessage('Gender must be m, f, or o'),
  body('mobile_no').notEmpty().withMessage('Mobile number required'),
  body('signup_type').equals('e').withMessage('Signup type must be "e"'),
];

// Register
router.post('/register', registerValidation, validateRequest, authController.register);

// Login
router.post(
  '/login',
  [body('email').isEmail(), body('password').notEmpty()],
  validateRequest,
  authController.login
);

// Mobile verification OTP
router.post('/verify-mobile', authController.verifyMobile);

// Email verification link
router.get('/verify-email', authController.verifyEmail);

module.exports = router;
