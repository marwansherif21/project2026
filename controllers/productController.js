const Product = require('../models/product.model');
const Category = require('../models/category.model');
const Cart = require('../models/cart.model');
const AppError = require('../utils/AppError');

const DEFAULT_USER_ID = 'default-user';

const getProducts = async (req, res, next) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10));
  const skip = (page - 1) * limit;

  const [products, total] = await Promise.all([
    Product.find().populate('category').skip(skip).limit(limit),
    Product.countDocuments(),
  ]);

  res.status(200).json({
    status: 'success',
    message: 'Products retrieved successfully',
    data: {
      products,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    },
  });
};

const getProduct = async (req, res, next) => {
  const product = await Product.findById(req.params.id).populate('category');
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
    return next(new AppError('Category not found', 400));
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

  if (category) {
    const categoryExists = await Category.findById(category);
    if (!categoryExists) {
      return next(new AppError('Category not found', 400));
    }
  }

  const product = await Product.findByIdAndUpdate(
    req.params.id,
    { name, description, price, stock, category, images },
    { new: true, runValidators: true }
  ).populate('category');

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
    message: 'Product removed successfully',
    data: null,
  });
};

const getCart = async (req, res, next) => {
  const userId = req.user?.id || DEFAULT_USER_ID;
  let cart = await Cart.findOne({ userId }).populate('items.product');
  if (!cart) {
    cart = {
      userId: DEFAULT_USER_ID,
      items: [],
      totalPrice: 0,
    };
  }

  res.status(200).json({
    status: 'success',
    message: 'Cart retrieved successfully',
    data: cart,
  });
};

const addToCart = async (req, res, next) => {
  const { productId, quantity = 1 } = req.body;
  const product = await Product.findById(productId);

  if (!product) {
    return next(new AppError('Product not found', 404));
  }

  const requestedQuantity = Number(quantity);
  if (requestedQuantity < 1) {
    return next(new AppError('Quantity must be at least 1', 400));
  }

  const userId = req.user?.id || DEFAULT_USER_ID;
  let cart = await Cart.findOne({ userId });
  if (!cart) {
    cart = new Cart({ userId, items: [] });
  }

  const existingItem = cart.items.find((item) => item.product.toString() === productId);
  const newQuantity = existingItem ? existingItem.quantity + requestedQuantity : requestedQuantity;

  if (newQuantity > product.stock) {
    return next(new AppError('Quantity exceeds available stock', 400));
  }

  if (existingItem) {
    existingItem.quantity = newQuantity;
    existingItem.price = product.price;
  } else {
    cart.items.push({
      product: product._id,
      quantity: requestedQuantity,
      price: product.price,
    });
  }

  await cart.save();
  await cart.populate('items.product');

  res.status(201).json({
    status: 'success',
    message: 'Cart updated successfully',
    data: cart,
  });
};

const updateCartItem = async (req, res, next) => {
  const { quantity } = req.body;
  const { productId } = req.params;
  const userId = req.user?.id || DEFAULT_USER_ID;

  const cart = await Cart.findOne({ userId });
  if (!cart) {
    return next(new AppError('Cart not found', 404));
  }

  const item = cart.items.find((item) => item.product.toString() === productId);
  if (!item) {
    return next(new AppError('Cart item not found', 404));
  }

  const requestedQuantity = Number(quantity);
  if (requestedQuantity <= 0) {
    cart.items = cart.items.filter((item) => item.product.toString() !== productId);
  } else {
    const product = await Product.findById(productId);
    if (!product) {
      return next(new AppError('Product not found', 404));
    }

    if (requestedQuantity > product.stock) {
      return next(new AppError('Quantity exceeds available stock', 400));
    }

    item.quantity = requestedQuantity;
    item.price = product.price;
  }

  await cart.save();
  await cart.populate('items.product');

  res.status(200).json({
    status: 'success',
    message: 'Cart item updated successfully',
    data: cart,
  });
};

const removeCartItem = async (req, res, next) => {
  const { productId } = req.params;
  const userId = req.user?.id || DEFAULT_USER_ID;
  const cart = await Cart.findOne({ userId });

  if (!cart) {
    return next(new AppError('Cart not found', 404));
  }

  const itemExists = cart.items.some((item) => item.product.toString() === productId);
  if (!itemExists) {
    return next(new AppError('Cart item not found', 404));
  }

  cart.items = cart.items.filter((item) => item.product.toString() !== productId);
  await cart.save();
  await cart.populate('items.product');

  res.status(200).json({
    status: 'success',
    message: 'Cart item removed successfully',
    data: cart,
  });
};

module.exports = {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
};
