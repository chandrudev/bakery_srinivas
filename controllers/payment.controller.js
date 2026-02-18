/**
 * Payment Controller — payment creation, verification, and webhook.
 */

const paymentService = require('../services/payment.service');
const asyncHandler = require('../utils/asyncHandler');
const { successResponse } = require('../utils/helpers');

/** POST /api/payments/create — initiate payment for an order */
const createPayment = asyncHandler(async (req, res) => {
  const { orderId } = req.body;
  const result = await paymentService.createPayment(orderId, req.user.id);
  successResponse(res, result, 'Payment initiated', 201);
});

/** POST /api/payments/verify — verify after client-side payment */
const verifyPayment = asyncHandler(async (req, res) => {
  const result = await paymentService.verifyPayment(req.body);
  successResponse(res, result, 'Payment verified');
});

/** POST /api/payments/webhook — gateway webhook (no auth, signature-verified) */
const handleWebhook = asyncHandler(async (req, res) => {
  const signature = req.headers['x-payment-signature'] || '';
  const result = await paymentService.handleWebhook(req.body, signature);
  successResponse(res, result, 'Webhook received');
});

/** GET /api/payments/order/:orderId — get payment info for an order */
const getPaymentByOrder = asyncHandler(async (req, res) => {
  const payment = await paymentService.getPaymentByOrderId(req.params.orderId);
  successResponse(res, payment);
});

module.exports = { createPayment, verifyPayment, handleWebhook, getPaymentByOrder };

