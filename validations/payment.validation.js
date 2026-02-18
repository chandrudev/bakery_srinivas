/**
 * Validation schemas for payment routes.
 */

const Joi = require('joi');

const verifyPaymentSchema = Joi.object({
  orderId: Joi.string().required(),
  gatewayPaymentId: Joi.string().required(),
  gatewaySignature: Joi.string().required(),
});

module.exports = { verifyPaymentSchema };

