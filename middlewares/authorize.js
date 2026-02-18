/**
 * Authorization Middleware — checks if the authenticated user has
 * one of the required roles.
 *
 * Usage:
 *   router.get('/admin', authenticate, authorize('ADMIN'), controller);
 *   router.get('/shared', authenticate, authorize('ADMIN', 'DELIVERY'), controller);
 */

const ApiError = require('../utils/ApiError');

/**
 * @param  {...string} allowedRoles - Roles permitted to access the route
 */
const authorize = (...allowedRoles) => {
  return (req, _res, next) => {
    if (!req.user) {
      return next(ApiError.unauthorized('Authentication required'));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(
        ApiError.forbidden('You do not have permission to perform this action'),
      );
    }

    next();
  };
};

module.exports = authorize;

