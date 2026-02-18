/**
 * General-purpose helper utilities.
 */

const { v4: uuidv4 } = require('uuid');

/**
 * Generate a unique identifier (UUID v4).
 * Centralised so the ID strategy can be swapped in one place.
 */
const generateId = () => uuidv4();

/**
 * Strip sensitive fields from a user object before sending to client.
 * @param {Object} user
 * @returns {Object}
 */
const sanitizeUser = (user) => {
  if (!user) return null;
  const { password, ...safe } = user;
  return safe;
};

/**
 * Build a standard API success response envelope.
 */
const successResponse = (res, data = null, message = 'Success', statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

module.exports = { generateId, sanitizeUser, successResponse };

