/**
 * Admin Controller — admin-only operations.
 */

const adminService = require('../services/admin.service');
const orderService = require('../services/order.service');
const productService = require('../services/product.service');
const userService = require('../services/user.service');
const asyncHandler = require('../utils/asyncHandler');
const { successResponse } = require('../utils/helpers');

/** GET /api/admin/dashboard */
const getDashboard = asyncHandler(async (_req, res) => {
  const stats = await adminService.getDashboard();
  successResponse(res, stats);
});

/** GET /api/admin/orders — all orders */
const getAllOrders = asyncHandler(async (_req, res) => {
  const orders = await orderService.getAllOrders();
  successResponse(res, orders);
});

/** PATCH /api/admin/orders/:id/status — update order status */
const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await orderService.updateOrderStatus(req.params.id, req.body.status);
  successResponse(res, order, 'Order status updated');
});

/** PATCH /api/admin/orders/:id/assign — assign delivery person */
const assignDelivery = asyncHandler(async (req, res) => {
  const order = await orderService.assignDelivery(req.params.id, req.body.deliveryPersonId);
  successResponse(res, order, 'Delivery person assigned');
});

/** GET /api/admin/products — all products (including unavailable) */
const getAllProducts = asyncHandler(async (_req, res) => {
  const products = await productService.getAllProducts();
  successResponse(res, products);
});

/** GET /api/admin/users — all users */
const getAllUsers = asyncHandler(async (_req, res) => {
  const users = await userService.getAllUsers();
  successResponse(res, users);
});

/** POST /api/admin/users — create user with any role */
const createUser = asyncHandler(async (req, res) => {
  const user = await adminService.createUser(req.body);
  successResponse(res, user, 'User created', 201);
});

/** DELETE /api/admin/users/:id */
const deleteUser = asyncHandler(async (req, res) => {
  await adminService.deleteUser(req.params.id);
  successResponse(res, null, 'User deleted');
});

/** GET /api/admin/delivery-personnel */
const getDeliveryPersonnel = asyncHandler(async (_req, res) => {
  const personnel = await adminService.getDeliveryPersonnel();
  successResponse(res, personnel);
});

module.exports = {
  getDashboard,
  getAllOrders,
  updateOrderStatus,
  assignDelivery,
  getAllProducts,
  getAllUsers,
  createUser,
  deleteUser,
  getDeliveryPersonnel,
};

