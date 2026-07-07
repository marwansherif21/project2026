const Category = require('../models/category');
const AppError = require('../utils/AppError');

const getCategories = async (req, res, next) => {
  const categories = await Category.find();
  res.status(200).json({
    status: 'success',
    message: 'Categories retrieved successfully',
    data: categories,
  });
};

const getCategory = async (req, res, next) => {
  const category = await Category.findById(req.params.id);
  if (!category) {
    return next(new AppError('Category not found', 404));
  }

  res.status(200).json({
    status: 'success',
    message: 'Category retrieved successfully',
    data: category,
  });
};

const createCategory = async (req, res, next) => {
  const { name, description, slug } = req.body;
  const category = await Category.create({ name, description, slug });

  res.status(201).json({
    status: 'success',
    message: 'Category created successfully',
    data: category,
  });
};

const updateCategory = async (req, res, next) => {
  const { name, description, slug } = req.body;
  const category = await Category.findByIdAndUpdate(
    req.params.id,
    { name, description, slug },
    { new: true, runValidators: true }
  );

  if (!category) {
    return next(new AppError('Category not found', 404));
  }

  res.status(200).json({
    status: 'success',
    message: 'Category updated successfully',
    data: category,
  });
};

const deleteCategory = async (req, res, next) => {
  const category = await Category.findByIdAndDelete(req.params.id);
  if (!category) {
    return next(new AppError('Category not found', 404));
  }

  res.status(200).json({
    status: 'success',
    message: 'Category removed successfully',
    data: null,
  });
};

module.exports = {
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory,
};
