const express = require('express');
const { protect } = require('../middleware/auth');
const { orderValidation, handleValidationErrors } = require('../middleware/validation');
const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
} = require('../controllers/ordersController');

const router = express.Router();

router.use(protect);

router.route('/').post(orderValidation, handleValidationErrors, createOrder).get(getOrders);
router.route('/:id').get(getOrderById);
router.route('/:id/status').patch(updateOrderStatus);

module.exports = router;
