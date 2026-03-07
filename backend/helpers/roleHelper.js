const { UserRole } = require('../graphql/models');

// Role type constants
const ROLE_TYPES = {
  USER: 0,
  ADMIN: 1,
  HOST: 2
};

// Role names for display
const ROLE_NAMES = {
  0: 'user',
  1: 'admin',
  2: 'host'
};

/**
 * Get all roles for a user
 * @param {number} userId - User ID
 * @returns {Promise<Array<number>>} - Array of role types
 */
const getUserRoles = async (userId) => {
  const roles = await UserRole.findAll({
    where: { usr_rol_usr_id: userId },
    attributes: ['usr_rol_type']
  });
  return roles.map(r => r.usr_rol_type);
};

/**
 * Get role names for a user
 * @param {number} userId - User ID
 * @returns {Promise<Array<string>>} - Array of role names
 */
const getUserRoleNames = async (userId) => {
  const roleTypes = await getUserRoles(userId);
  return roleTypes.map(type => ROLE_NAMES[type]);
};

/**
 * Check if user has specific role
 * @param {number} userId - User ID
 * @param {number} roleType - Role type (0: user, 1: admin, 2: host)
 * @returns {Promise<boolean>}
 */
const hasRole = async (userId, roleType) => {
  const role = await UserRole.findOne({
    where: {
      usr_rol_usr_id: userId,
      usr_rol_type: roleType
    }
  });
  return !!role;
};

/**
 * Check if user is admin
 * @param {number} userId - User ID
 * @returns {Promise<boolean>}
 */
const isAdmin = async (userId) => {
  return await hasRole(userId, ROLE_TYPES.ADMIN);
};

/**
 * Check if user is host
 * @param {number} userId - User ID
 * @returns {Promise<boolean>}
 */
const isHost = async (userId) => {
  return await hasRole(userId, ROLE_TYPES.HOST);
};

/**
 * Check if user has any of the specified roles
 * @param {number} userId - User ID
 * @param {Array<number>} roleTypes - Array of role types
 * @returns {Promise<boolean>}
 */
const hasAnyRole = async (userId, roleTypes) => {
  const userRoles = await getUserRoles(userId);
  return roleTypes.some(type => userRoles.includes(type));
};

/**
 * Add role to user
 * @param {number} userId - User ID
 * @param {number} roleType - Role type to add
 * @returns {Promise<Object>} - Created role
 */
const addRole = async (userId, roleType) => {
  // Check if role already exists
  const existing = await hasRole(userId, roleType);
  if (existing) {
    throw new Error(`User already has ${ROLE_NAMES[roleType]} role`);
  }

  return await UserRole.create({
    usr_rol_usr_id: userId,
    usr_rol_type: roleType
  });
};

/**
 * Ensure user has role (adds if not exists, safe version of addRole)
 * @param {number} userId - User ID
 * @param {number} roleType - Role type to ensure
 * @returns {Promise<Object|null>} - Created role or null if already exists
 */
const ensureRole = async (userId, roleType) => {
  // Check if role already exists
  const existing = await hasRole(userId, roleType);
  if (existing) {
    return null; // Already has role, no action needed
  }

  return await UserRole.create({
    usr_rol_usr_id: userId,
    usr_rol_type: roleType
  });
};

/**
 * Remove role from user
 * @param {number} userId - User ID
 * @param {number} roleType - Role type to remove
 * @returns {Promise<number>} - Number of deleted rows
 */
const removeRole = async (userId, roleType) => {
  return await UserRole.destroy({
    where: {
      usr_rol_usr_id: userId,
      usr_rol_type: roleType
    }
  });
};

/**
 * Get highest role level for user (for permission checks)
 * @param {number} userId - User ID
 * @returns {Promise<number>} - Highest role type (1 = admin is highest)
 */
const getHighestRole = async (userId) => {
  const roles = await getUserRoles(userId);
  if (roles.length === 0) return ROLE_TYPES.USER;
  return Math.max(...roles);
};

/**
 * Check if user has required role level
 * @param {number} userId - User ID
 * @param {number} requiredLevel - Required role level (1 = admin, 2 = host, 0 = user)
 * @returns {Promise<boolean>}
 */
const hasRoleLevel = async (userId, requiredLevel) => {
  const highestRole = await getHighestRole(userId);
  
  // Admin (1) has access to everything
  if (highestRole === ROLE_TYPES.ADMIN) return true;
  
  // Check if user has the required role
  return await hasRole(userId, requiredLevel);
};

module.exports = {
  ROLE_TYPES,
  ROLE_NAMES,
  getUserRoles,
  getUserRoleNames,
  hasRole,
  isAdmin,
  isHost,
  hasAnyRole,
  addRole,
  ensureRole,
  removeRole,
  getHighestRole,
  hasRoleLevel
};
