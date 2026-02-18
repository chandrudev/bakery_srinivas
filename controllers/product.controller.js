/**
 * Product Controller — CRUD for bakery products.
 */

const productService = require('../services/product.service');
const asyncHandler = require('../utils/asyncHandler');
const { successResponse } = require('../utils/helpers');

/** GET /api/products — public, available products only */
const getProducts = asyncHandler(async (_req, res) => {
  const products = await productService.getAvailableProducts();
  successResponse(res, products);
});

/** GET /api/products/:id */
const getProduct = asyncHandler(async (req, res) => {
  const product = await productService.getProductById(req.params.id);
  successResponse(res, product);
});

/** POST /api/products (admin) */
const createProduct = asyncHandler(async (req, res) => {
  const product = await productService.createProduct(req.body);
  successResponse(res, product, 'Product created', 201);
});

/** PATCH /api/products/:id (admin) */
const updateProduct = asyncHandler(async (req, res) => {
  const product = await productService.updateProduct(req.params.id, req.body);
  successResponse(res, product, 'Product updated');
});

/** DELETE /api/products/:id (admin) */
const deleteProduct = asyncHandler(async (req, res) => {
  await productService.deleteProduct(req.params.id);
  successResponse(res, null, 'Product deleted');
});

module.exports = { getProducts, getProduct, createProduct, updateProduct, deleteProduct };

