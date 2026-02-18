/**
 * Validation schemas for product routes.
 */

const Joi = require('joi');

const createProductSchema = Joi.object({
  name: Joi.string().trim().min(2).max(200).required(),
  description: Joi.string().trim().max(2000).optional(),
  price: Joi.number().positive().precision(2).required(),
  category: Joi.string().trim().max(100).optional(),
  images: Joi.array()
    .items(
      Joi.object({
        url: Joi.string().uri().required(),
        altText: Joi.string().max(200).optional(),
      }),
    )
    .max(10)
    .optional(),
  isAvailable: Joi.boolean().default(true),
});

const updateProductSchema = Joi.object({
  name: Joi.string().trim().min(2).max(200).optional(),
  description: Joi.string().trim().max(2000).optional(),
  price: Joi.number().positive().precision(2).optional(),
  category: Joi.string().trim().max(100).optional(),
  images: Joi.array()
    .items(
      Joi.object({
        url: Joi.string().uri().required(),
        altText: Joi.string().max(200).optional(),
      }),
    )
    .max(10)
    .optional(),
  isAvailable: Joi.boolean().optional(),
}).min(1); // At least one field required

module.exports = { createProductSchema, updateProductSchema };

