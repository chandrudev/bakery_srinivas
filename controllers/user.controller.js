/**
 * User Controller — profile operations.
 */

const userService = require('../services/user.service');
const asyncHandler = require('../utils/asyncHandler');
const { successResponse } = require('../utils/helpers');

/** GET /api/users/me */
const getProfile = asyncHandler(async (req, res) => {
  const user = await userService.getProfile(req.user.id);
  successResponse(res, user);
});

/** PATCH /api/users/me */
const updateProfile = asyncHandler(async (req, res) => {
  const user = await userService.updateProfile(req.user.id, req.body);
  successResponse(res, user, 'Profile updated');
});

module.exports = { getProfile, updateProfile };

