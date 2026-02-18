/**
 * Validation schemas for authentication routes.
 */

const Joi = require('joi');
const { ROLES } = require('../config/roles');

const registerSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  email: Joi.string().email().lowercase().trim().required(),
  password: Joi.string().min(6).max(128).required(),
  phone: Joi.string()
    .pattern(/^[0-9]{10}$/)
    .message('Phone must be a 10-digit number')
    .required(),
  address: Joi.string().trim().max(500).optional(),
  role: Joi.string()
    .valid(ROLES.CUSTOMER, ROLES.DELIVERY)
    .default(ROLES.CUSTOMER),
});

const loginSchema = Joi.object({
  email: Joi.string().email().lowercase().trim().required(),
  password: Joi.string().required(),
});

module.exports = { registerSchema, loginSchema };

