const express = require('express');
const router = express.Router();
const asyncHandler = require('../middleware/asyncHandler');
const { protect } = require('../middleware/auth');
const { categoryValidation, handleValidationErrors } = require('../middleware/validation');
const {
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory,
} = require('../controllers/categoryController');

router.route('/').get(asyncHandler(getCategories)).post(protect, categoryValidation, handleValidationErrors, asyncHandler(createCategory));
router.route('/:id').get(asyncHandler(getCategory)).patch(protect, asyncHandler(updateCategory)).delete(protect, asyncHandler(deleteCategory));

module.exports = router;
