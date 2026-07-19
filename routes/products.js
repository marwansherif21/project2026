const express = require('express');
const router = express.Router();
const asyncHandler = require('../middleware/asyncHandler');
const { protect } = require('../middleware/auth');
const { productValidation, productUpdateValidation, handleValidationErrors } = require('../middleware/validation');
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productsController');

router.route('/').get(asyncHandler(getProducts)).post(protect, productValidation, handleValidationErrors, asyncHandler(createProduct));
router.route('/:id').get(asyncHandler(getProduct)).patch(protect, productUpdateValidation, handleValidationErrors, asyncHandler(updateProduct)).delete(protect, asyncHandler(deleteProduct));

module.exports = router;
