/**
 * Order Controller — order placement & retrieval.
 */

const orderService = require('../services/order.service');
const asyncHandler = require('../utils/asyncHandler');
const { successResponse } = require('../utils/helpers');

/** POST /api/orders — customer places an order */
const createOrder = asyncHandler(async (req, res) => {
  const order = await orderService.createOrder(req.user.id, req.body);
  successResponse(res, order, 'Order created — proceed to payment', 201);
});

/** GET /api/orders — customer's own orders */
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await orderService.getCustomerOrders(req.user.id);
  successResponse(res, orders);
});

/** GET /api/orders/:id — single order (ownership enforced in service) */
const getOrder = asyncHandler(async (req, res) => {
  const order = await orderService.getOrderById(req.params.id, req.user.id, req.user.role);
  successResponse(res, order);
});

module.exports = { createOrder, getMyOrders, getOrder };

