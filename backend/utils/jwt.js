const jwt = require('jsonwebtoken');
const config = require('../config');

/**
 * Generate Access Token (short-lived, 15 minutes)
 * @param {Object} user - User object
 * @returns {string} - JWT access token
 */
const generateAccessToken = (user) => {
  const payload = {
    usr_id: user.usr_id,
    usr_email: user.usr_email,
    type: 'access'
  };

  return jwt.sign(payload, config.jwt.secret, {
    expiresIn: '15m' // 15 minutes
  });
};

/**
 * Generate Refresh Token JWT (long-lived)
 * @param {Object} user - User object
 * @returns {string} - JWT refresh token
 */
const generateRefreshTokenJWT = (user) => {
  const payload = {
    usr_id: user.usr_id,
    type: 'refresh'
  };

  return jwt.sign(payload, config.jwt.secret, {
    expiresIn: '30d' // 30 days
  });
};

/**
 * Generate Token (legacy - for backward compatibility)
 * @param {Object} user - User object
 * @returns {string} - JWT token
 */
const generateToken = (user) => {
  return generateAccessToken(user);
};

/**
 * Verify Token
 * @param {string} token - JWT token
 * @returns {Object|null} - Decoded token payload or null if invalid
 */
const verifyToken = (token) => {
  try {
    return jwt.verify(token, config.jwt.secret);
  } catch (error) {
    return null;
  }
};

/**
 * Decode Token without verification (for debugging)
 * @param {string} token - JWT token
 * @returns {Object} - Decoded token payload
 */
const decodeToken = (token) => {
  return jwt.decode(token);
};

module.exports = {
  generateToken,
  generateAccessToken,
  generateRefreshTokenJWT,
  verifyToken,
  decodeToken
};
