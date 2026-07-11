require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Category = require('../models/category');
const Product = require('../models/product');
const Order = require('../models/order');
const Cart = require('../models/cart');

const seedData = async () => {
  try {
    await connectDB();

    await Order.deleteMany();
    await Product.deleteMany();
    await Category.deleteMany();
    await Cart.deleteMany();

    const categories = await Category.insertMany([
      {
        name: 'Apparel',
        description: 'Clothing and accessories for everyday wear.',
      },
      {
        name: 'Electronics',
        description: 'Smart devices, audio, and home electronics.',
      },
      {
        name: 'Home',
        description: 'Home essentials and decor for modern living.',
      },
    ]);

    const products = await Product.insertMany([
      {
        name: 'Classic T-Shirt',
        description: 'A lightweight cotton t-shirt for everyday wear.',
        price: 19.99,
        stock: 50,
        category: categories[0]._id,
        images: ['https://example.com/images/tshirt.jpg'],
      },
      {
        name: 'Denim Jacket',
        description: 'A timeless denim jacket with a comfortable fit.',
        price: 59.99,
        stock: 30,
        category: categories[0]._id,
        images: ['https://example.com/images/denim-jacket.jpg'],
      },
      {
        name: 'Noise-Cancelling Headphones',
        description: 'Wireless headphones with deep bass and active noise cancellation.',
        price: 129.99,
        stock: 20,
        category: categories[1]._id,
        images: ['https://example.com/images/headphones.jpg'],
      },
      {
        name: 'Smart Speaker',
        description: 'Voice-controlled speaker with premium sound.',
        price: 89.95,
        stock: 25,
        category: categories[1]._id,
        images: ['https://example.com/images/speaker.jpg'],
      },
      {
        name: 'Ceramic Mug',
        description: 'A durable ceramic mug for coffee or tea.',
        price: 12.5,
        stock: 100,
        category: categories[2]._id,
        images: ['https://example.com/images/mug.jpg'],
      },
      {
        name: 'Throw Pillow',
        description: 'A soft decorative pillow for sofas and chairs.',
        price: 24.0,
        stock: 40,
        category: categories[2]._id,
        images: ['https://example.com/images/pillow.jpg'],
      },
    ]);

    console.log(`Seeded ${categories.length} categories and ${products.length} products.`);
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    await mongoose.disconnect();
    process.exit(1);
  }
};

seedData();
