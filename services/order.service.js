/**
 * Order Service — handles order creation, status management, and queries.
 *
 * Order lifecycle:
 *   PENDING_PAYMENT → CONFIRMED → PREPARING → OUT_FOR_DELIVERY → DELIVERED
 *                                                                ↘ CANCELLED
 */

const orderRepo = require('../repositories/order.repository');
const productRepo = require('../repositories/product.repository');
const { generateId } = require('../utils/helpers');
const ApiError = require('../utils/ApiError');

const ORDER_STATUS = Object.freeze({
  PENDING_PAYMENT: 'PENDING_PAYMENT',
  CONFIRMED: 'CONFIRMED',
  PREPARING: 'PREPARING',
  OUT_FOR_DELIVERY: 'OUT_FOR_DELIVERY',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED',
});

/**
 * Create a new order (customer).
 * Order starts in PENDING_PAYMENT; becomes CONFIRMED after payment succeeds.
 */
const createOrder = async (customerId, { items, deliveryAddress, notes }) => {
  // Validate products & calculate total
  let totalAmount = 0;
  const enrichedItems = [];

  for (const item of items) {
    const product = await productRepo.findById(item.productId);
    if (!product) {
      throw ApiError.badRequest(`Product not found: ${item.productId}`);
    }
    if (!product.isAvailable) {
      throw ApiError.badRequest(`Product is unavailable: ${product.name}`);
    }

    const lineTotal = product.price * item.quantity;
    totalAmount += lineTotal;

    enrichedItems.push({
      productId: product.id,
      productName: product.name,
      price: product.price,
      quantity: item.quantity,
      lineTotal,
    });
  }

  const order = {
    id: generateId(),
    customerId,
    items: enrichedItems,
    totalAmount: Math.round(totalAmount * 100) / 100, // round to 2 decimals
    deliveryAddress,
    notes: notes || '',
    status: ORDER_STATUS.PENDING_PAYMENT,
    paymentStatus: 'PENDING',
    deliveryPersonId: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  return orderRepo.create(order);
};

/** Get orders for the current customer. */
const getCustomerOrders = async (customerId) => {
  return orderRepo.findByCustomerId(customerId);
};

/** Get a single order (with ownership check for customers). */
const getOrderById = async (orderId, userId, role) => {
  const order = await orderRepo.findById(orderId);
  if (!order) throw ApiError.notFound('Order not found');

  // Customers can only see their own orders
  if (role === 'CUSTOMER' && order.customerId !== userId) {
    throw ApiError.forbidden('Access denied');
  }

  // Delivery personnel can only see assigned orders
  if (role === 'DELIVERY' && order.deliveryPersonId !== userId) {
    throw ApiError.forbidden('Access denied');
  }

  return order;
};

/** Get all orders (admin). */
const getAllOrders = async () => {
  return orderRepo.findAll();
};

/** Update order status (admin). */
const updateOrderStatus = async (orderId, status) => {
  const order = await orderRepo.findById(orderId);
  if (!order) throw ApiError.notFound('Order not found');

  return orderRepo.updateById(orderId, { status });
};

/**
 * Mark order as paid — called internally when payment is verified.
 */
const markOrderPaid = async (orderId) => {
  return orderRepo.updateById(orderId, {
    status: ORDER_STATUS.CONFIRMED,
    paymentStatus: 'PAID',
  });
};

/** Assign a delivery person to an order (admin). */
const assignDelivery = async (orderId, deliveryPersonId) => {
  const order = await orderRepo.findById(orderId);
  if (!order) throw ApiError.notFound('Order not found');

  return orderRepo.updateById(orderId, {
    deliveryPersonId,
    status: ORDER_STATUS.OUT_FOR_DELIVERY,
  });
};

module.exports = {
  ORDER_STATUS,
  createOrder,
  getCustomerOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  markOrderPaid,
  assignDelivery,
};

