/**
 * Order Routes — customer order placement & retrieval.
 */

const { Router } = require('express');
const orderController = require('../controllers/order.controller');
const authenticate = require('../middlewares/auth');
const authorize = require('../middlewares/authorize');
const validate = require('../middlewares/validate');
const { createOrderSchema } = require('../validations/order.validation');

const router = Router();

// All order routes require authentication
router.use(authenticate);

router.post(
  '/',
  authorize('CUSTOMER'),
  validate(createOrderSchema),
  orderController.createOrder,
);

router.get('/', authorize('CUSTOMER'), orderController.getMyOrders);
router.get('/:id', authorize('CUSTOMER', 'ADMIN', 'DELIVERY'), orderController.getOrder);

module.exports = router;

