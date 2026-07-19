const mongoose = require('mongoose');
const Product = require('../models/product.model');
const Cart = require('../models/cart.model');
const Order = require('../models/order.model');
const AppError = require('../utils/AppError');
const asyncHandler = require('../middleware/asyncHandler');

exports.createOrder = asyncHandler(async (req, res, next) => {
  const { shippingAddress } = req.body;

  if (!shippingAddress || !shippingAddress.street || !shippingAddress.city || !shippingAddress.country) {
    return next(new AppError('Shipping address is required', 400));
  }

  const cart = await Cart.findOne({ user: req.user.id });
  if (!cart || cart.items.length === 0) {
    return next(new AppError('Cart is empty', 400));
  }

  const orderItems = [];
  let totalPrice = 0;

  for (const cartItem of cart.items) {
    const product = await Product.findById(cartItem.product);

    if (!product) {
      return next(new AppError(`Product not found: ${cartItem.product}`, 404));
    }

    if (product.stock < cartItem.quantity) {
      return next(new AppError(`Not enough stock for ${product.name}`, 400));
    }

    orderItems.push({
      product: product._id,
      name: product.name,
      price: product.price,
      quantity: cartItem.quantity,
    });

    totalPrice += product.price * cartItem.quantity;
  }

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    for (const item of orderItems) {
      await Product.findByIdAndUpdate(
        item.product,
        { $inc: { stock: -item.quantity } },
        { new: true, session }
      );
    }

    const order = await Order.create(
      {
        userId: req.user.id,
        items: orderItems,
        totalPrice,
        shippingAddress,
      },
      { session }
    );

    await Cart.findOneAndUpdate({ user: req.user.id }, { items: [], totalPrice: 0 }, { session });

    await session.commitTransaction();
    session.endSession();

    res.status(201).json({
      status: 'success',
      data: order,
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    return next(error);
  }
});

exports.getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find().sort('-createdAt');
  res.status(200).json({ status: 'success', results: orders.length, data: orders });
});

exports.getOrderById = asyncHandler(async (req, res, next) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    return next(new AppError('Order not found', 404));
  }
  res.status(200).json({ status: 'success', data: order });
});

exports.updateOrderStatus = asyncHandler(async (req, res, next) => {
  const { status } = req.body;
  const allowedStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];

  if (!status || !allowedStatuses.includes(status)) {
    return next(new AppError(`Status must be one of: ${allowedStatuses.join(', ')}`, 400));
  }

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true }
  );

  if (!order) {
    return next(new AppError('Order not found', 404));
  }

  res.status(200).json({ status: 'success', data: order });
});
