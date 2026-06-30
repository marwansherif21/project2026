const Order = require('../models/order');
const Cart = require('../models/cart');

const DEFAULT_USER_ID = 'default-user';

const createOrder = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ userId: DEFAULT_USER_ID }).populate('items.product');

    if (!cart || !cart.items.length) {
      res.status(400);
      throw new Error('Cart is empty');
    }

    const orderItems = cart.items.map((item) => {
      if (!item.product) {
        throw new Error('Unable to resolve product for cart item');
      }

      return {
        productId: item.product._id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        category: item.product.category,
      };
    });

    const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const order = await Order.create({
      userId: DEFAULT_USER_ID,
      items: orderItems,
      total,
    });

    cart.items = [];
    await cart.save();

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ userId: DEFAULT_USER_ID }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, userId: DEFAULT_USER_ID });

    if (!order) {
      res.status(404);
      throw new Error('Order not found');
    }

    res.json(order);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
};
