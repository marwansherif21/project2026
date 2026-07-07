const express = require('express');
const router = express.Router();
const asyncHandler = require('../middleware/asyncHandler');
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');

router.route('/').get(asyncHandler(getProducts)).post(asyncHandler(createProduct));
router.route('/:id').get(asyncHandler(getProduct)).put(asyncHandler(updateProduct)).delete(asyncHandler(deleteProduct));

module.exports = router;
