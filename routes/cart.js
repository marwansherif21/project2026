const express = require('express');
const router = express.Router();
const asyncHandler = require('../middleware/asyncHandler');
const { protect } = require('../middleware/auth');
const { cartItemValidation, handleValidationErrors } = require('../middleware/validation');
const {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
  emptyCart,
} = require('../controllers/cartController');

router.use(protect);
router.route('/').get(asyncHandler(getCart)).delete(asyncHandler(emptyCart));
router.route('/items').post(cartItemValidation, handleValidationErrors, asyncHandler(addToCart));
router.route('/items/:productId').patch(asyncHandler(updateCartItem)).delete(asyncHandler(removeCartItem));

module.exports = router;
