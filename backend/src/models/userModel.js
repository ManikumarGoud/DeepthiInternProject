import pool from '../config/db.js';

export const createUser = async (user) => {
  const { email, password, full_name, gender, mobile_no, signup_type } = user;
  const query = `
    INSERT INTO users (email, password, full_name, gender, mobile_no, signup_type)
    VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`;
  const values = [email, password, full_name, gender, mobile_no, signup_type];
  const { rows } = await pool.query(query, values);
  return rows[0];
};

export const getUserByEmail = async (email) => {
  const { rows } = await pool.query(`SELECT * FROM users WHERE email = $1`, [email]);
  return rows[0];
};

export const updateUserMobileVerified = async (userId) => {
  await pool.query(`UPDATE users SET is_mobile_verified = true WHERE id = $1`, [userId]);
};

export const updateUserEmailVerified = async (userId) => {
  await pool.query(`UPDATE users SET is_email_verified = true WHERE id = $1`, [userId]);
};
