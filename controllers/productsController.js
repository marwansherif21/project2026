const Product = require('../models/product.model');
const Category = require('../models/category.model');
const AppError = require('../utils/AppError');

const getProducts = async (req, res, next) => {
  const { category, minPrice, maxPrice, inStock, search } = req.query;
  const filter = {};

  if (category) {
    filter.category = category;
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    filter.price = {};
    if (minPrice !== undefined) {
      filter.price.$gte = Number(minPrice);
    }
    if (maxPrice !== undefined) {
      filter.price.$lte = Number(maxPrice);
    }
  }

  if (inStock === 'true') {
    filter.stock = { $gt: 0 };
  }

  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ];
  }

  const products = await Product.find(filter).populate('category', 'name');

  res.status(200).json({
    status: 'success',
    message: 'Products retrieved successfully',
    data: products,
  });
};

const getProduct = async (req, res, next) => {
  const product = await Product.findById(req.params.id).populate('category', 'name description');

  if (!product) {
    return next(new AppError('Product not found', 404));
  }

  res.status(200).json({
    status: 'success',
    message: 'Product retrieved successfully',
    data: product,
  });
};

const createProduct = async (req, res, next) => {
  const { name, description, price, stock, category, images } = req.body;

  const categoryExists = await Category.findById(category);
  if (!categoryExists) {
    return next(new AppError('Category not found', 404));
  }

  const product = await Product.create({
    name,
    description,
    price,
    stock,
    category,
    images,
  });

  res.status(201).json({
    status: 'success',
    message: 'Product created successfully',
    data: product,
  });
};

const updateProduct = async (req, res, next) => {
  const { name, description, price, stock, category, images } = req.body;
  const updateData = {};

  if (name !== undefined) updateData.name = name;
  if (description !== undefined) updateData.description = description;
  if (price !== undefined) updateData.price = price;
  if (stock !== undefined) updateData.stock = stock;
  if (category !== undefined) updateData.category = category;
  if (images !== undefined) updateData.images = images;

  if (category !== undefined) {
    const categoryExists = await Category.findById(category);
    if (!categoryExists) {
      return next(new AppError('Category not found', 404));
    }
  }

  const product = await Product.findByIdAndUpdate(req.params.id, updateData, {
    new: true,
    runValidators: true,
  }).populate('category', 'name description');

  if (!product) {
    return next(new AppError('Product not found', 404));
  }

  res.status(200).json({
    status: 'success',
    message: 'Product updated successfully',
    data: product,
  });
};

const deleteProduct = async (req, res, next) => {
  const product = await Product.findByIdAndDelete(req.params.id);

  if (!product) {
    return next(new AppError('Product not found', 404));
  }

  res.status(200).json({
    status: 'success',
    message: 'Product deleted successfully',
    data: null,
  });
};

module.exports = {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
};
