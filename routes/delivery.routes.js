/**
 * Delivery Routes — delivery personnel operations.
 */

const { Router } = require('express');
const deliveryController = require('../controllers/delivery.controller');
const authenticate = require('../middlewares/auth');
const authorize = require('../middlewares/authorize');

const router = Router();

// All delivery routes require authentication + DELIVERY role
router.use(authenticate, authorize('DELIVERY'));

router.get('/orders', deliveryController.getAssignedOrders);
router.patch('/orders/:id/deliver', deliveryController.markDelivered);

module.exports = router;

