const { verifyToken } = require('../utils/jwt');
const { User } = require('../graphql/models');
const { getAccessToken } = require('./cookieHelper');

/**
 * Get authenticated user from request
 * Supports both HTTP-only cookies and Authorization header
 * Call this in resolvers that need authentication
 * Usage: const user = await getAuthUser(req);
 */
const getAuthUser = async (req) => {
  try {
    // Get token from cookie or Authorization header
    const token = getAccessToken(req);

    if (!token) {
      return null;
    }

    // Verify and decode token
    const decoded = verifyToken(token);
    if (!decoded) {
      return null;
    }

    // Check token type
    if (decoded.type && decoded.type !== 'access') {
      return null;
    }

    // Fetch user from database with only needed fields
    const user = await User.findByPk(decoded.usr_id, {
      attributes: ['usr_id', 'usr_email', 'usr_is_enabled', 'usr_is_active']
    });

    // User not found or disabled
    if (!user || !user.usr_is_enabled) {
      return null;
    }

    return user.toJSON();
  } catch (error) {
    console.error('Auth error:', error);
    return null;
  }
};

module.exports = { getAuthUser };
