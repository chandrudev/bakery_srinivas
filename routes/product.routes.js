/**
 * Product Routes — public browsing + admin CRUD.
 */

const { Router } = require('express');
const productController = require('../controllers/product.controller');
const authenticate = require('../middlewares/auth');
const authorize = require('../middlewares/authorize');
const validate = require('../middlewares/validate');
const { createProductSchema, updateProductSchema } = require('../validations/product.validation');

const router = Router();

// Public routes
router.get('/', productController.getProducts);
router.get('/:id', productController.getProduct);

// Admin-only routes
router.post(
  '/',
  authenticate,
  authorize('ADMIN'),
  validate(createProductSchema),
  productController.createProduct,
);

router.patch(
  '/:id',
  authenticate,
  authorize('ADMIN'),
  validate(updateProductSchema),
  productController.updateProduct,
);

router.delete(
  '/:id',
  authenticate,
  authorize('ADMIN'),
  productController.deleteProduct,
);

module.exports = router;

