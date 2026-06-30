const express = require('express');
const router = express.Router();
const {
  createOrder,
  getOrders,
  getOrderById,
} = require('../controllers/orederController');

router.route('/').post(createOrder).get(getOrders);
router.route('/:id').get(getOrderById);

module.exports = router;
