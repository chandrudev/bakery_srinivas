/**
 * Auth Controller — handles HTTP layer for authentication.
 */

const authService = require('../services/auth.service');
const asyncHandler = require('../utils/asyncHandler');
const { successResponse } = require('../utils/helpers');

/** POST /api/auth/register */
const register = asyncHandler(async (req, res) => {
  const result = await authService.register(req.body);
  successResponse(res, result, 'Registration successful', 201);
});

/** POST /api/auth/login */
const login = asyncHandler(async (req, res) => {
  const result = await authService.login(req.body);
  successResponse(res, result, 'Login successful');
});

module.exports = { register, login };

