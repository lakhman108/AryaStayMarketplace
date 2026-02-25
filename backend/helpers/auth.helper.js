const { getAuthUser } = require('./authMiddleware');

/**
 * Authentication Helper for GraphQL Resolvers
 * Each resolver decides if it needs authentication
 * Usage: const authCheck = await requireAuth(context.req);
 */

/**
 * Check if user is authenticated from request
 * @param {Object} req - Express request object from context
 * @returns {Object} - { success: boolean, message: string, user: Object }
 */
const requireAuth = async (req) => {
  const user = await getAuthUser(req);
  
  if (!user) {
    return { 
      success: false, 
      message: 'Authentication required. Please login.' 
    };
  }

  return { 
    success: true, 
    user 
  };
};

/**
 * Check if user has required role
 * @param {Object} req - Express request object from context
 * @param {Number} requiredRoleLevel - 1: user, 2: moderator, 3: admin
 * @param {String} resource - Optional resource name for error message
 * @returns {Object} - { success: boolean, message: string, user: Object }
 */
const requireRole = async (req, requiredRoleLevel, resource = null) => {
  // First check authentication
  const authCheck = await requireAuth(req);
  if (!authCheck.success) {
    return authCheck;
  }

  const user = authCheck.user;

  // Check if account is enabled
  if (!user.usr_is_enabled) {
    return { 
      success: false, 
      message: 'Account is disabled. Please contact support.' 
    };
  }

  // Role hierarchy
  const roleHierarchy = { 
    user: 1, 
    moderator: 2, 
    admin: 3 
  };
  
  const userRoleLevel = roleHierarchy[user.usr_role] || 0;
  
  if (userRoleLevel < requiredRoleLevel) {
    const resourceMsg = resource ? ` to access ${resource}` : '';
    return { 
      success: false, 
      message: `Insufficient permissions${resourceMsg}` 
    };
  }

  return { 
    success: true, 
    user 
  };
};

/**
 * Legacy function for backward compatibility
 * @deprecated Use requireAuth or requireRole instead
 */
const checkAuthValid = async (req, requiredRole = null, resource = null) => {
  if (requiredRole) {
    return await requireRole(req, requiredRole, resource);
  }
  return await requireAuth(req);
};

module.exports = {
  requireAuth,
  requireRole,
  checkAuthValid // For backward compatibility
};
