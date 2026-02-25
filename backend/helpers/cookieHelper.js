const config = require('../config');

/**
 * Set HTTP-only cookie with access token
 * @param {Object} res - Express response object
 * @param {string} token - Access token
 */
const setAccessTokenCookie = (res, token) => {
  res.cookie('accessToken', token, {
    httpOnly: true,        // Cannot be accessed by JavaScript
    secure: config.nodeEnv === 'production', // HTTPS only in production
    sameSite: 'strict',    // CSRF protection
    maxAge: 15 * 60 * 1000 // 15 minutes
  });
};

/**
 * Set HTTP-only cookie with refresh token
 * @param {Object} res - Express response object
 * @param {string} token - Refresh token
 */
const setRefreshTokenCookie = (res, token) => {
  res.cookie('refreshToken', token, {
    httpOnly: true,        // Cannot be accessed by JavaScript
    secure: config.nodeEnv === 'production', // HTTPS only in production
    sameSite: 'strict',    // CSRF protection
    maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
    path: '/graphql'       // Only send to GraphQL endpoint
  });
};

/**
 * Clear authentication cookies
 * @param {Object} res - Express response object
 */
const clearAuthCookies = (res) => {
  res.clearCookie('accessToken');
  res.clearCookie('refreshToken', { path: '/graphql' });
};

/**
 * Get access token from cookie or Authorization header
 * @param {Object} req - Express request object
 * @returns {string|null} - Access token or null
 */
const getAccessToken = (req) => {
  // Try cookie first (more secure)
  if (req.cookies && req.cookies.accessToken) {
    return req.cookies.accessToken;
  }

  // Fallback to Authorization header (for mobile apps)
  if (req.headers && req.headers.authorization) {
    const authHeader = req.headers.authorization;
    if (authHeader.startsWith('Bearer ')) {
      return authHeader.substring(7);
    }
  }

  // Try req.get method (for different request structures)
  if (typeof req.get === 'function') {
    const authHeader = req.get('authorization');
    if (authHeader && authHeader.startsWith('Bearer ')) {
      return authHeader.substring(7);
    }
  }

  return null;
};

/**
 * Get refresh token from cookie
 * @param {Object} req - Express request object
 * @returns {string|null} - Refresh token or null
 */
const getRefreshToken = (req) => {
  return req.cookies?.refreshToken || null;
};

module.exports = {
  setAccessTokenCookie,
  setRefreshTokenCookie,
  clearAuthCookies,
  getAccessToken,
  getRefreshToken
};
