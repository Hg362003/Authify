const jwt = require('jsonwebtoken');
const jwtSecret = process.env.JWT_SECRET || 'changeme';

function sign(payload, options = {}) {
  return jwt.sign(payload, jwtSecret, options);
}

function verify(token) {
  return jwt.verify(token, jwtSecret);
}

module.exports = { sign, verify };


