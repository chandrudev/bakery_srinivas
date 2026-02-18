/**
 * Rate Limiter Middleware — protects APIs from abuse / spam.
 * Uses express-rate-limit under the hood; configuration comes from env.
 */

const rateLimit = require('express-rate-limit');
const config = require('../config');

const limiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.max,
  standardHeaders: true, // Return rate limit info in RateLimit-* headers
  legacyHeaders: false,  // Disable X-RateLimit-* headers
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again later.',
  },
});

module.exports = limiter;

