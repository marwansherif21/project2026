const express = require('express');
const router = express.Router();
const asyncHandler = require('../middleware/asyncHandler');
const { protect } = require('../middleware/auth');
const { productValidation, handleValidationErrors } = require('../middleware/validation');
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');

router.route('/').get(asyncHandler(getProducts)).post(protect, productValidation, handleValidationErrors, asyncHandler(createProduct));
router.route('/:id').get(asyncHandler(getProduct)).put(protect, productValidation, handleValidationErrors, asyncHandler(updateProduct)).delete(protect, asyncHandler(deleteProduct));

module.exports = router;
