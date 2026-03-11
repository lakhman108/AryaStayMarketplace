const config = require('../config');

/**
 * Set HTTP-only cookie with access token
 * @param {Object} res - Express response object
 * @param {string} token - Access token
 */
const setAccessTokenCookie = (res, token) => {
  res.cookie('accessToken', token, {
    httpOnly: true,
    secure: config.nodeEnv === 'production',
    sameSite: config.nodeEnv === 'production' ? 'strict' : 'lax',
    maxAge: 15 * 60 * 1000
  });
};

/**
 * Set HTTP-only cookie with refresh token
 * @param {Object} res - Express response object
 * @param {string} token - Refresh token
 */
const setRefreshTokenCookie = (res, token) => {
  res.cookie('refreshToken', token, {
    httpOnly: true,
    secure: config.nodeEnv === 'production',
    sameSite: config.nodeEnv === 'production' ? 'strict' : 'lax',
    maxAge: 30 * 24 * 60 * 60 * 1000,
    path: '/'
  });
};

/**
 * Clear authentication cookies
 * @param {Object} res - Express response object
 */
const clearAuthCookies = (res) => {
  res.clearCookie('accessToken');
  res.clearCookie('refreshToken', { path: '/' });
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

  // Get headers - handle different request structures
  const headers = req.headers || req[Object.getOwnPropertySymbols(req).find(s => s.toString() === 'Symbol(kHeaders)')] || {};
  
  // Fallback to Authorization header (for mobile apps and Apollo Studio)
  const authHeader = headers.authorization || headers.Authorization;
  if (authHeader && typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }

  // Try req.get method (for different request structures)
  if (typeof req.get === 'function') {
    const authHeaderFromGet = req.get('authorization');
    if (authHeaderFromGet && authHeaderFromGet.startsWith('Bearer ')) {
      return authHeaderFromGet.substring(7);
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
