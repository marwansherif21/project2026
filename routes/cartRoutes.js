const express = require('express');
const router = express.Router();
const asyncHandler = require('../middleware/asyncHandler');
const {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
} = require('../controllers/productController');

router.route('/').get(asyncHandler(getCart)).post(asyncHandler(addToCart));
router.route('/:productId').put(asyncHandler(updateCartItem)).delete(asyncHandler(removeCartItem));

module.exports = router;
