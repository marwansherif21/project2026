const Product = require('../models/product.model');
const Cart = require('../models/cart.model');
const AppError = require('../utils/AppError');

const getCart = async (req, res, next) => {
  const userId = req.user?.id || 'default-user';
  let cart = await Cart.findOne({ user: userId }).populate('items.product');

  if (!cart) {
    cart = new Cart({ user: userId, items: [], totalPrice: 0 });
    await cart.save();
  }

  res.status(200).json({
    status: 'success',
    message: 'Cart retrieved successfully',
    data: cart,
  });
};

const addToCart = async (req, res, next) => {
  const userId = req.user?.id || 'default-user';
  const { productId, quantity = 1 } = req.body;

  const product = await Product.findById(productId);
  if (!product) {
    return next(new AppError('Product not found', 404));
  }

  if (product.stock <= 0) {
    return next(new AppError('Product is out of stock', 400));
  }

  const requestedQuantity = Number(quantity);
  if (requestedQuantity < 1) {
    return next(new AppError('Quantity must be at least 1', 400));
  }

  let cart = await Cart.findOne({ user: userId });
  if (!cart) {
    cart = new Cart({ user: userId, items: [] });
  }

  const existingItem = cart.items.find((item) => item.product.toString() === productId);
  if (existingItem) {
    const newQuantity = existingItem.quantity + requestedQuantity;
    if (newQuantity > product.stock) {
      return next(new AppError('Quantity exceeds available stock', 400));
    }
    existingItem.quantity = newQuantity;
    existingItem.price = product.price;
  } else {
    if (requestedQuantity > product.stock) {
      return next(new AppError('Quantity exceeds available stock', 400));
    }
    cart.items.push({
      product: product._id,
      quantity: requestedQuantity,
      price: product.price,
    });
  }

  cart.calculateTotalPrice();
  await cart.save();
  await cart.populate('items.product');

  res.status(201).json({
    status: 'success',
    message: 'Product added to cart successfully',
    data: cart,
  });
};

const updateCartItem = async (req, res, next) => {
  const userId = req.user?.id || 'default-user';
  const { productId } = req.params;
  const { quantity } = req.body;

  const cart = await Cart.findOne({ user: userId });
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
    if (product.stock < requestedQuantity) {
      return next(new AppError('Quantity exceeds available stock', 400));
    }
    item.quantity = requestedQuantity;
    item.price = product.price;
  }

  cart.calculateTotalPrice();
  await cart.save();
  await cart.populate('items.product');

  res.status(200).json({
    status: 'success',
    message: 'Cart item updated successfully',
    data: cart,
  });
};

const removeCartItem = async (req, res, next) => {
  const userId = req.user?.id || 'default-user';
  const { productId } = req.params;

  const cart = await Cart.findOne({ user: userId });
  if (!cart) {
    return next(new AppError('Cart not found', 404));
  }

  const itemIndex = cart.items.findIndex((item) => item.product.toString() === productId);
  if (itemIndex === -1) {
    return next(new AppError('Cart item not found', 404));
  }

  cart.items.splice(itemIndex, 1);
  cart.calculateTotalPrice();
  await cart.save();
  await cart.populate('items.product');

  res.status(200).json({
    status: 'success',
    message: 'Cart item removed successfully',
    data: cart,
  });
};

const emptyCart = async (req, res, next) => {
  const userId = req.user?.id || 'default-user';

  const cart = await Cart.findOne({ user: userId });
  if (!cart) {
    return next(new AppError('Cart not found', 404));
  }

  cart.items = [];
  cart.calculateTotalPrice();
  await cart.save();

  res.status(200).json({
    status: 'success',
    message: 'Cart emptied successfully',
    data: cart,
  });
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
  emptyCart,
};
