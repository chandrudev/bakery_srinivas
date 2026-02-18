/**
 * Product Service — CRUD operations for bakery products.
 */

const productRepo = require('../repositories/product.repository');
const { generateId } = require('../utils/helpers');
const { processMultipleImages } = require('../utils/imageHandler');
const ApiError = require('../utils/ApiError');

/** List all available products (public). */
const getAvailableProducts = async () => {
  return productRepo.findAvailable();
};

/** List all products including unavailable (admin). */
const getAllProducts = async () => {
  return productRepo.findAll();
};

/** Get a single product by ID. */
const getProductById = async (productId) => {
  const product = await productRepo.findById(productId);
  if (!product) throw ApiError.notFound('Product not found');
  return product;
};

/** Create a new product (admin). */
const createProduct = async (data) => {
  const product = {
    id: generateId(),
    name: data.name,
    description: data.description || '',
    price: data.price,
    category: data.category || 'General',
    images: processMultipleImages(data.images || []),
    isAvailable: data.isAvailable !== undefined ? data.isAvailable : true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  return productRepo.create(product);
};

/** Update an existing product (admin). */
const updateProduct = async (productId, updates) => {
  const existing = await productRepo.findById(productId);
  if (!existing) throw ApiError.notFound('Product not found');

  // Process images if provided
  if (updates.images) {
    updates.images = processMultipleImages(updates.images);
  }

  return productRepo.updateById(productId, updates);
};

/** Delete a product (admin). */
const deleteProduct = async (productId) => {
  const deleted = await productRepo.deleteById(productId);
  if (!deleted) throw ApiError.notFound('Product not found');
  return true;
};

module.exports = {
  getAvailableProducts,
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};

