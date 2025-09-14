const db = require('../services/db');
const bcrypt = require('bcrypt');
const createError = require('http-errors');
const admin = require('../services/firebase');
const { generateToken } = require('../utils/jwt');

exports.register = async (req, res, next) => {
  try {
    const { email, password, full_name, gender, mobile_no, signup_type } = req.body;

    // Check if user exists
    const exists = await db.query('SELECT id FROM users WHERE email = $1 OR mobile_no = $2', [email, mobile_no]);
    if (exists.rowCount > 0) return next(createError(400, 'Email or mobile number already registered'));

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user via Firebase Authentication email/password
    await admin.auth().createUser({ email, password, displayName: full_name, phoneNumber: mobile_no });

    // Insert into DB
    const result = await db.query(
      `INSERT INTO users(email, password, full_name, gender, mobile_no, signup_type)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
      [email, hashedPassword, full_name, gender, mobile_no, signup_type]
    );

    // TODO: Send Firebase Email and SMS OTP verification here (implementation depends on Firebase rules)

    res.status(201).json({
      success: true,
      message: 'User registered successfully. Please verify mobile OTP.',
      data: { user_id: result.rows[0].id },
    });
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const userResult = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    if (userResult.rowCount === 0) throw createError(401, 'Invalid credentials');

    const user = userResult.rows[0];
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) throw createError(401, 'Invalid credentials');

    // Verify Firebase Authentication user (optional, can rely on token only if desired)

    const jwtToken = generateToken(user);

    res.json({ success: true, token: jwtToken });
  } catch (error) {
    next(error);
  }
};

// Mobile verification (update is_mobile_verified)
exports.verifyMobile = async (req, res, next) => {
  try {
    const { userId, otp } = req.body;

    // Verify OTP with Firebase Admin SDK or Firebase Realtime DB (implementation dependent)
    // Here, we assume OTP is verified externally

    await db.query('UPDATE users SET is_mobile_verified = true WHERE id = $1', [userId]);

    res.json({ success: true, message: 'Mobile number verified' });
  } catch (error) {
    next(error);
  }
};

// Email verification triggered via Firebase link: Just status update here
exports.verifyEmail = async (req, res, next) => {
  try {
    const { userId } = req.query;

    await db.query('UPDATE users SET is_email_verified = true WHERE id = $1', [userId]);

    res.json({ success: true, message: 'Email verified' });
  } catch (error) {
    next(error);
  }
};
