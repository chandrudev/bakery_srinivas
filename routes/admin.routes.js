/**
 * Admin Routes — admin-only operations.
 */

const { Router } = require('express');
const adminController = require('../controllers/admin.controller');
const authenticate = require('../middlewares/auth');
const authorize = require('../middlewares/authorize');
const validate = require('../middlewares/validate');
const { updateOrderStatusSchema, assignDeliverySchema } = require('../validations/order.validation');
const { registerSchema } = require('../validations/auth.validation');

const router = Router();

// All admin routes require authentication + ADMIN role
router.use(authenticate, authorize('ADMIN'));

// Dashboard
router.get('/dashboard', adminController.getDashboard);

// Order management
router.get('/orders', adminController.getAllOrders);
router.patch('/orders/:id/status', validate(updateOrderStatusSchema), adminController.updateOrderStatus);
router.patch('/orders/:id/assign', validate(assignDeliverySchema), adminController.assignDelivery);

// Product management (all products view)
router.get('/products', adminController.getAllProducts);

// User management
router.get('/users', adminController.getAllUsers);
router.post('/users', adminController.createUser);
router.delete('/users/:id', adminController.deleteUser);

// Delivery personnel
router.get('/delivery-personnel', adminController.getDeliveryPersonnel);

module.exports = router;

