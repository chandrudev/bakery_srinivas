/**
 * Delivery Service — delivery-person specific operations.
 */

const orderRepo = require('../repositories/order.repository');
const { ORDER_STATUS } = require('./order.service');
const ApiError = require('../utils/ApiError');

/** Get all orders assigned to the delivery person. */
const getAssignedOrders = async (deliveryPersonId) => {
  return orderRepo.findByDeliveryPersonId(deliveryPersonId);
};

/** Mark an assigned order as delivered. */
const markDelivered = async (orderId, deliveryPersonId) => {
  const order = await orderRepo.findById(orderId);
  if (!order) throw ApiError.notFound('Order not found');

  if (order.deliveryPersonId !== deliveryPersonId) {
    throw ApiError.forbidden('This order is not assigned to you');
  }

  if (order.status === ORDER_STATUS.DELIVERED) {
    throw ApiError.badRequest('Order is already marked as delivered');
  }

  if (order.status === ORDER_STATUS.CANCELLED) {
    throw ApiError.badRequest('Cannot deliver a cancelled order');
  }

  return orderRepo.updateById(orderId, {
    status: ORDER_STATUS.DELIVERED,
    deliveredAt: new Date().toISOString(),
  });
};

module.exports = { getAssignedOrders, markDelivered };

