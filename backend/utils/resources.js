/**
 * S3 Resource Types and Folder Configuration
 * Centralized configuration for all S3 uploads
 */

// S3 Resource Types (top-level folders in S3)
const S3_RESOURCES = {
  PROPERTIES: 'properties',
  USERS: 'users',
  HOSTS: 'hosts',
  DOCUMENTS: 'documents',
  PRIVATE_DOCUMENTS: 'private-documents',
  TEMP: 'temp',
};

// Property-related folders
const PROPERTY_FOLDERS = {
  PHOTOS: 'photos',
  FLOOR_PLANS: 'floor-plans',
  DOCUMENTS: 'documents',
  THUMBNAILS: 'thumbnails',
};

// User-related folders
const USER_FOLDERS = {
  AVATARS: 'avatars',
  DOCUMENTS: 'documents',
  PROFILE_PHOTOS: 'profile-photos',
};

// Host-related folders
const HOST_FOLDERS = {
  VERIFICATION: 'verification',
  DOCUMENTS: 'documents',
  PROFILE_PHOTOS: 'profile-photos',
};

/**
 * Get property folder path
 * @param {number} propertyId - Property ID
 * @param {string} folderType - Folder type from PROPERTY_FOLDERS
 * @returns {string} Folder path
 */
function getPropertyFolder(propertyId, folderType = PROPERTY_FOLDERS.PHOTOS) {
  return `property-${propertyId}/${folderType}`;
}

/**
 * Get user folder path
 * @param {number} userId - User ID
 * @param {string} folderType - Folder type from USER_FOLDERS
 * @returns {string} Folder path
 */
function getUserFolder(userId, folderType = USER_FOLDERS.AVATARS) {
  return `user-${userId}/${folderType}`;
}

/**
 * Get host folder path
 * @param {number} hostId - Host ID
 * @param {string} folderType - Folder type from HOST_FOLDERS
 * @returns {string} Folder path
 */
function getHostFolder(hostId, folderType = HOST_FOLDERS.PROFILE_PHOTOS) {
  return `host-${hostId}/${folderType}`;
}

/**
 * Get property photo folder (simplified)
 * @param {number} propertyId - Property ID
 * @returns {string} Folder path for property photos
 */
function getPropertyPhotoFolder(propertyId) {
  return `property-${propertyId}`;
}

/**
 * Get property floor plan folder
 * @param {number} propertyId - Property ID
 * @returns {string} Folder path for floor plans
 */
function getPropertyFloorPlanFolder(propertyId) {
  return getPropertyFolder(propertyId, PROPERTY_FOLDERS.FLOOR_PLANS);
}

/**
 * Get user avatar folder
 * @param {number} userId - User ID
 * @returns {string} Folder path for user avatars
 */
function getUserAvatarFolder(userId) {
  return getUserFolder(userId, USER_FOLDERS.AVATARS);
}

/**
 * Get host verification folder
 * @param {number} hostId - Host ID
 * @returns {string} Folder path for host verification documents
 */
function getHostVerificationFolder(hostId) {
  return getHostFolder(hostId, HOST_FOLDERS.VERIFICATION);
}

module.exports = {
  // Resource types
  S3_RESOURCES,
  
  // Folder types
  PROPERTY_FOLDERS,
  USER_FOLDERS,
  HOST_FOLDERS,
  
  // Helper functions
  getPropertyFolder,
  getUserFolder,
  getHostFolder,
  getPropertyPhotoFolder,
  getPropertyFloorPlanFolder,
  getUserAvatarFolder,
  getHostVerificationFolder,
};
