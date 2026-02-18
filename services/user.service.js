/**
 * User Service — profile management.
 */

const userRepo = require('../repositories/user.repository');
const { sanitizeUser } = require('../utils/helpers');
const ApiError = require('../utils/ApiError');

/** Get current user's profile. */
const getProfile = async (userId) => {
  const user = await userRepo.findById(userId);
  if (!user) throw ApiError.notFound('User not found');
  return sanitizeUser(user);
};

/** Update current user's profile (name, phone, address). */
const updateProfile = async (userId, updates) => {
  const user = await userRepo.findById(userId);
  if (!user) throw ApiError.notFound('User not found');

  // Only allow safe fields
  const allowedUpdates = {};
  if (updates.name) allowedUpdates.name = updates.name;
  if (updates.phone) allowedUpdates.phone = updates.phone;
  if (updates.address) allowedUpdates.address = updates.address;

  const updated = await userRepo.updateById(userId, allowedUpdates);
  return sanitizeUser(updated);
};

/** Get all users (admin only). */
const getAllUsers = async () => {
  const users = await userRepo.findAll();
  return users.map(sanitizeUser);
};

module.exports = { getProfile, updateProfile, getAllUsers };

