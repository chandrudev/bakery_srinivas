/**
 * Auth Service — handles registration, login, and token generation.
 */

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('../config');
const { ROLES } = require('../config/roles');
const userRepo = require('../repositories/user.repository');
const { generateId, sanitizeUser } = require('../utils/helpers');
const ApiError = require('../utils/ApiError');

const SALT_ROUNDS = 10;

/**
 * Register a new user.
 * Admins cannot self-register — they must be created by another admin.
 */
const register = async ({ name, email, password, phone, address, role }) => {
  // Prevent self-registration as ADMIN
  if (role === ROLES.ADMIN) {
    throw ApiError.forbidden('Admin accounts cannot be self-registered');
  }

  // Check duplicate email
  const existing = await userRepo.findByEmail(email);
  if (existing) {
    throw ApiError.conflict('Email is already registered');
  }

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

  const token = _generateToken(user);
  return { user: sanitizeUser(user), token };
};

/**
 * Authenticate user with email & password.
 */
const login = async ({ email, password }) => {
  const user = await userRepo.findByEmail(email);
  if (!user) {
    throw ApiError.unauthorized('Invalid email or password');
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw ApiError.unauthorized('Invalid email or password');
  }

  const token = _generateToken(user);
  return { user: sanitizeUser(user), token };
};

/* --------- Private helpers --------- */

const _generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    config.jwt.secret,
    { expiresIn: config.jwt.expiresIn },
  );
};

module.exports = { register, login };

