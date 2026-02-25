const { v4: uuidv4 } = require('uuid');

/**
 * Generate a small UUID (first 8 characters)
 * @returns {string} - Short UUID
 */
function smallUuid() {
  return uuidv4().split('-')[0];
}

/**
 * Generate a full UUID
 * @returns {string} - Full UUID
 */
function fullUuid() {
  return uuidv4();
}

module.exports = {
  smallUuid,
  fullUuid,
};
