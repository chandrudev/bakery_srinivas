/**
 * Admin Service — admin-specific business logic.
 */

const bcrypt = require('bcryptjs');
const userRepo = require('../repositories/user.repository');
const orderRepo = require('../repositories/order.repository');
const { ROLES } = require('../config/roles');
const { generateId, sanitizeUser } = require('../utils/helpers');
const ApiError = require('../utils/ApiError');

const SALT_ROUNDS = 10;

/** Dashboard summary stats. */
const getDashboard = async () => {
  const orders = await orderRepo.findAll();
  const users = await userRepo.findAll();

  const totalRevenue = orders
    .filter((o) => o.paymentStatus === 'PAID')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  return {
    totalOrders: orders.length,
    totalUsers: users.length,
    totalRevenue: Math.round(totalRevenue * 100) / 100,
    ordersByStatus: _countByField(orders, 'status'),
  };
};

/** Create a user with any role (admin can create other admins). */
const createUser = async ({ name, email, password, phone, address, role }) => {
  const existing = await userRepo.findByEmail(email);
  if (existing) throw ApiError.conflict('Email is already registered');

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  const user = {
    id: generateId(),
    name,
    email,
    password: hashedPassword,
    phone,
    address: address || '',
    role: role || ROLES.CUSTOMER,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  await userRepo.create(user);
  return sanitizeUser(user);
};

/** Delete a user (admin). */
const deleteUser = async (userId) => {
  const deleted = await userRepo.deleteById(userId);
  if (!deleted) throw ApiError.notFound('User not found');
  return true;
};

/** Get all delivery personnel. */
const getDeliveryPersonnel = async () => {
  const users = await userRepo.findBy({ role: ROLES.DELIVERY });
  return users.map(sanitizeUser);
};

/* --------- Helpers --------- */

const _countByField = (arr, field) => {
  return arr.reduce((acc, item) => {
    const key = item[field] || 'UNKNOWN';
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});
};

module.exports = { getDashboard, createUser, deleteUser, getDeliveryPersonnel };

