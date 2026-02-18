/**
 * Delivery Controller — delivery personnel operations.
 */

const deliveryService = require('../services/delivery.service');
const asyncHandler = require('../utils/asyncHandler');
const { successResponse } = require('../utils/helpers');

/** GET /api/delivery/orders — assigned orders */
const getAssignedOrders = asyncHandler(async (req, res) => {
  const orders = await deliveryService.getAssignedOrders(req.user.id);
  successResponse(res, orders);
});

/** PATCH /api/delivery/orders/:id/deliver — mark as delivered */
const markDelivered = asyncHandler(async (req, res) => {
  const order = await deliveryService.markDelivered(req.params.id, req.user.id);
  successResponse(res, order, 'Order marked as delivered');
});

module.exports = { getAssignedOrders, markDelivered };

