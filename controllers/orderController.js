const Order = require('../models/order');
const Cart = require('../models/cart');
const Product = require('../models/product');
const AppError = require('../utils/AppError');

const DEFAULT_USER_ID = 'default-user';

const createOrder = async (req, res, next) => {
  const userId = req.user?.id || DEFAULT_USER_ID;
  const cart = await Cart.findOne({ userId }).populate('items.product');
  if (!cart || !cart.items.length) {
    return next(new AppError('Cart is empty', 400));
  }

  const { shippingAddress } = req.body;
  if (!shippingAddress) {
    return next(new AppError('Shipping address is required', 400));
  }

  const orderItems = [];
  let totalPrice = 0;

  for (const item of cart.items) {
    const product = await Product.findById(item.product);
    if (!product) {
      return next(new AppError('Unable to resolve product for cart item', 400));
    }

    if (item.quantity > product.stock) {
      return next(new AppError(`Insufficient stock for product ${product.name}`, 400));
    }

    product.stock -= item.quantity;
    await product.save();

    orderItems.push({
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity: item.quantity,
      category: product.category,
    });

    totalPrice += product.price * item.quantity;
  }

  const order = await Order.create({
    userId,
    items: orderItems,
    totalPrice,
    shippingAddress,
  });

  cart.items = [];
  await cart.save();

  res.status(201).json({
    status: 'success',
    message: 'Order created successfully',
    data: order,
  });
};

const getOrders = async (req, res, next) => {
  const userId = req.user?.id || DEFAULT_USER_ID;
  const orders = await Order.find({ userId }).sort({ createdAt: -1 });
  res.status(200).json({
    status: 'success',
    message: 'Orders retrieved successfully',
    data: orders,
  });
};

const getOrderById = async (req, res, next) => {
  const userId = req.user?.id || DEFAULT_USER_ID;
  const order = await Order.findOne({ _id: req.params.id, userId });
  if (!order) {
    return next(new AppError('Order not found', 404));
  }

  res.status(200).json({
    status: 'success',
    message: 'Order retrieved successfully',
    data: order,
  });
};

const updateOrderStatus = async (req, res, next) => {
  const { status } = req.body;
  const userId = req.user?.id || DEFAULT_USER_ID;
  const allowedStatuses = ['pending', 'processing', 'shipped', 'completed', 'cancelled'];
  if (!allowedStatuses.includes(status)) {
    return next(new AppError('Invalid order status', 400));
  }

  const order = await Order.findOne({ _id: req.params.id, userId });
  if (!order) {
    return next(new AppError('Order not found', 404));
  }

  order.status = status;
  await order.save();

  res.status(200).json({
    status: 'success',
    message: 'Order status updated successfully',
    data: order,
  });
};

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
};
