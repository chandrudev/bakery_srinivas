/**
 * Payment Routes — payment creation, verification, and webhook.
 */

const { Router } = require('express');
const paymentController = require('../controllers/payment.controller');
const authenticate = require('../middlewares/auth');
const authorize = require('../middlewares/authorize');
const validate = require('../middlewares/validate');
const { verifyPaymentSchema } = require('../validations/payment.validation');

const router = Router();

// Webhook — NO auth (verified by signature), must be before auth middleware
router.post('/webhook', paymentController.handleWebhook);

// Authenticated routes
router.post(
  '/create',
  authenticate,
  authorize('CUSTOMER'),
  paymentController.createPayment,
);

router.post(
  '/verify',
  authenticate,
  authorize('CUSTOMER'),
  validate(verifyPaymentSchema),
  paymentController.verifyPayment,
);

router.get(
  '/order/:orderId',
  authenticate,
  authorize('CUSTOMER', 'ADMIN'),
  paymentController.getPaymentByOrder,
);

module.exports = router;

