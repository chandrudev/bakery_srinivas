/**
 * Centralized Error-Handling Middleware.
 * All errors thrown or passed via next(err) land here.
 */

const config = require('../config');
const ApiError = require('../utils/ApiError');

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, _req, res, _next) => {
  let error = err;

  // Wrap non-ApiError instances for consistent shape
  if (!(error instanceof ApiError)) {
    const statusCode = error.statusCode || 500;
    const message = error.message || 'Internal Server Error';
    error = new ApiError(statusCode, message, false);
  }

  const response = {
    success: false,
    message: error.message,
    ...(config.env === 'development' && { stack: error.stack }),
  };

  // Log unexpected errors for observability
  if (!error.isOperational) {
    console.error('[ERROR]', err);
  }

  res.status(error.statusCode).json(response);
};

module.exports = errorHandler;

