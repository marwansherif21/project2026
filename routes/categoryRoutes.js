const express = require('express');
const router = express.Router();
const asyncHandler = require('../middleware/asyncHandler');
const { protect } = require('../middleware/auth');
const {
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory,
} = require('../controllers/categoryController');

router.route('/').get(asyncHandler(getCategories)).post(protect, asyncHandler(createCategory));
router.route('/:id').get(asyncHandler(getCategory)).put(protect, asyncHandler(updateCategory)).delete(protect, asyncHandler(deleteCategory));

module.exports = router;
