const asyncHandler = require('../utils/asyncHandler');
const authService = require('../services/authService');

const { validationResult } = require('express-validator');

const register = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { name, email, password } = req.body;
  try {
    const user = await authService.registerUser({ name, email, password });
    res.status(201).json({ user });
  } catch (err) {
    console.error('authController.register - error:', err && err.stack ? err.stack : err);
    throw err;
  }
});

const login = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { email, password } = req.body;
  const result = await authService.loginUser({ email, password });
  res.json(result);
});

const me = asyncHandler(async (req, res) => {
  const userId = req.user && (req.user.sub || req.user.id);
  if (!userId) return res.status(401).json({ error: 'Unauthorized' });
  const user = await authService.getCurrentUser(userId);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ user });
});

module.exports = { register, login, me };
