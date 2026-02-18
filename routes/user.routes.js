/**
 * User Routes — profile management (authenticated).
 */

const { Router } = require('express');
const userController = require('../controllers/user.controller');
const authenticate = require('../middlewares/auth');

const router = Router();

// All user routes require authentication
router.use(authenticate);

router.get('/me', userController.getProfile);
router.patch('/me', userController.updateProfile);

module.exports = router;

