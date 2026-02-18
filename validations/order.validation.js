/**
 * Validation schemas for order routes.
 */

const Joi = require('joi');

const createOrderSchema = Joi.object({
  items: Joi.array()
    .items(
      Joi.object({
        productId: Joi.string().required(),
        quantity: Joi.number().integer().min(1).required(),
      }),
    )
    .min(1)
    .required(),
  deliveryAddress: Joi.string().trim().max(500).required(),
  notes: Joi.string().trim().max(1000).optional(),
});

const updateOrderStatusSchema = Joi.object({
  status: Joi.string()
    .valid('CONFIRMED', 'PREPARING', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED')
    .required(),
});

const assignDeliverySchema = Joi.object({
  deliveryPersonId: Joi.string().required(),
});

module.exports = { createOrderSchema, updateOrderStatusSchema, assignDeliverySchema };

