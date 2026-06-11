const jwt = require('jsonwebtoken');
const config = require('../config');

function signToken(payload, options = {}) {
  return jwt.sign(payload, config.JWT_SECRET, { expiresIn: '7d', ...options });
}

function verifyToken(token) {
  return jwt.verify(token, config.JWT_SECRET);
}

module.exports = { signToken, verifyToken };
