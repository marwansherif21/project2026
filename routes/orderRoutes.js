const express = require('express');
const router = express.Router();
const asyncHandler = require('../middleware/asyncHandler');
const { orderValidation, handleValidationErrors } = require('../middleware/validation');
const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
} = require('../controllers/orderController');

router.route('/').post(orderValidation, handleValidationErrors, asyncHandler(createOrder)).get(asyncHandler(getOrders));
router.route('/:id').get(asyncHandler(getOrderById));
router.route('/:id/status').patch(asyncHandler(updateOrderStatus));

module.exports = router;
