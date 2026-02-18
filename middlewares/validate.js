/**
 * Validation Middleware — uses a Joi schema to validate the request body.
 *
 * Usage:
 *   router.post('/register', validate(registerSchema), controller);
 */

const ApiError = require('../utils/ApiError');

/**
 * @param {import('joi').ObjectSchema} schema - Joi schema to validate against
 * @param {string} property - Request property to validate ('body' | 'query' | 'params')
 */
const validate = (schema, property = 'body') => {
  return (req, _res, next) => {
    const { error, value } = schema.validate(req[property], {
      abortEarly: false,   // Report all errors, not just the first
      stripUnknown: true,  // Remove unknown fields
    });

    if (error) {
      const messages = error.details.map((detail) => detail.message).join(', ');
      return next(ApiError.badRequest(messages));
    }

    // Replace request property with validated & sanitized value
    req[property] = value;
    next();
  };
};

module.exports = validate;

