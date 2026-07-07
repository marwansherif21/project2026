const express = require('express');
const router = express.Router();
const asyncHandler = require('../middleware/asyncHandler');
const {
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory,
} = require('../controllers/categoryController');

router.route('/').get(asyncHandler(getCategories)).post(asyncHandler(createCategory));
router.route('/:id').get(asyncHandler(getCategory)).put(asyncHandler(updateCategory)).delete(asyncHandler(deleteCategory));

module.exports = router;
