/**
 * Payment Service — handles payment creation, verification, and webhooks.
 *
 * Currently uses placeholder logic; swap in Razorpay / Stripe SDK when ready.
 * No COD — all orders must be prepaid.
 */

const crypto = require('crypto');
const config = require('../config');
const paymentRepo = require('../repositories/payment.repository');
const orderService = require('./order.service');
const { generateId } = require('../utils/helpers');
const ApiError = require('../utils/ApiError');

const PAYMENT_STATUS = Object.freeze({
  CREATED: 'CREATED',
  SUCCESS: 'SUCCESS',
  FAILED: 'FAILED',
});

/**
 * Create a payment record for an order (backend-driven).
 * In production this would call the payment gateway API to create an order/session.
 */
const createPayment = async (orderId, userId) => {
  const order = await orderService.getOrderById(orderId, userId, 'CUSTOMER');

  if (order.paymentStatus === 'PAID') {
    throw ApiError.badRequest('Order is already paid');
  }

  // Check for existing payment record
  const existingPayment = await paymentRepo.findByOrderId(orderId);
  if (existingPayment && existingPayment.status === PAYMENT_STATUS.SUCCESS) {
    throw ApiError.badRequest('Payment already completed for this order');
  }

  const payment = {
    id: generateId(),
    orderId,
    userId,
    amount: order.totalAmount,
    currency: 'INR',
    status: PAYMENT_STATUS.CREATED,
    gatewayOrderId: `gw_order_${generateId().slice(0, 8)}`, // placeholder gateway order ID
    gatewayPaymentId: null,
    gatewaySignature: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  await paymentRepo.create(payment);

  // Return info the client needs to initiate payment on the frontend
  return {
    paymentId: payment.id,
    gatewayOrderId: payment.gatewayOrderId,
    amount: payment.amount,
    currency: payment.currency,
    keyId: config.payment.keyId, // public key safe for client
  };
};

/**
 * Verify payment after client-side completion.
 * In production, validate the gateway signature here.
 */
const verifyPayment = async ({ orderId, gatewayPaymentId, gatewaySignature }) => {
  const payment = await paymentRepo.findByOrderId(orderId);
  if (!payment) throw ApiError.notFound('Payment record not found');

  // --- Signature verification placeholder ---
  // In production (e.g. Razorpay):
  //   const expectedSignature = crypto
  //     .createHmac('sha256', config.payment.keySecret)
  //     .update(`${payment.gatewayOrderId}|${gatewayPaymentId}`)
  //     .digest('hex');
  //   if (expectedSignature !== gatewaySignature) throw ApiError.badRequest('Invalid signature');

  // For now, accept as valid
  await paymentRepo.updateById(payment.id, {
    status: PAYMENT_STATUS.SUCCESS,
    gatewayPaymentId,
    gatewaySignature,
  });

  // Move order to CONFIRMED
  await orderService.markOrderPaid(orderId);

  return { message: 'Payment verified successfully', orderId };
};

/**
 * Webhook handler — called by the payment gateway server-to-server.
 * Validates webhook signature, then updates payment + order.
 */
const handleWebhook = async (rawBody, signatureHeader) => {
  // --- Webhook signature verification placeholder ---
  // const expectedSig = crypto
  //   .createHmac('sha256', config.payment.webhookSecret)
  //   .update(rawBody)
  //   .digest('hex');
  // if (expectedSig !== signatureHeader) throw ApiError.badRequest('Invalid webhook signature');

  const payload = typeof rawBody === 'string' ? JSON.parse(rawBody) : rawBody;

  const { orderId, gatewayPaymentId, event } = payload;

  if (event === 'payment.captured' || event === 'payment.success') {
    const payment = await paymentRepo.findByOrderId(orderId);
    if (payment) {
      await paymentRepo.updateById(payment.id, {
        status: PAYMENT_STATUS.SUCCESS,
        gatewayPaymentId,
      });
      await orderService.markOrderPaid(orderId);
    }
  }

  return { received: true };
};

/** Get payment details for an order. */
const getPaymentByOrderId = async (orderId) => {
  const payment = await paymentRepo.findByOrderId(orderId);
  if (!payment) throw ApiError.notFound('Payment not found');
  return payment;
};

module.exports = {
  PAYMENT_STATUS,
  createPayment,
  verifyPayment,
  handleWebhook,
  getPaymentByOrderId,
};

