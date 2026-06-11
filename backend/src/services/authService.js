const bcrypt = require('bcrypt');
const { query } = require('../config/db');
const { signToken } = require('../utils/jwt');

async function findUserByEmail(email) {
  try {
    const res = await query('SELECT id, email, password_hash, full_name, role, bio, created_at FROM users WHERE email = $1', [email]);
    return res.rows[0];
  } catch (err) {
    console.error('authService.findUserByEmail - query error:', err && err.stack ? err.stack : err);
    throw err;
  }
}

async function createUser({ name, email, password }) {
  try {
    const password_hash = await bcrypt.hash(password, 10);
    const res = await query(
      `INSERT INTO users(email, password_hash, full_name) VALUES($1, $2, $3) RETURNING id, email, full_name, role, bio, created_at`,
      [email, password_hash, name]
    );
    return res.rows[0];
  } catch (err) {
    console.error('authService.createUser - query error:', err && err.stack ? err.stack : err);
    throw err;
  }
}

async function registerUser({ name, email, password }) {
  const existing = await findUserByEmail(email);
  if (existing) {
    const err = new Error('Email already in use');
    err.status = 400;
    throw err;
  }
  const user = await createUser({ name, email, password });
  return user;
}

async function loginUser({ email, password }) {
  const user = await query('SELECT id, email, password_hash FROM users WHERE email = $1', [email]).then(r => r.rows[0]);
  if (!user) {
    const err = new Error('Invalid credentials');
    err.status = 400;
    throw err;
  }
  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) {
    const err = new Error('Invalid credentials');
    err.status = 400;
    throw err;
  }
  const token = signToken({ sub: user.id, email: user.email });
  return { token };
}

async function getCurrentUser(userId) {
  const res = await query('SELECT id, email, full_name, role, bio, created_at FROM users WHERE id = $1', [userId]);
  return res.rows[0];
}

module.exports = { registerUser, loginUser, getCurrentUser };
