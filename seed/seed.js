const dotenv = require('dotenv');
dotenv.config();

const connectDB = require('../config/db');
const Category = require('../models/category');
const Product = require('../models/product');

const seedData = async () => {
  try {
    await connectDB();

    await Category.deleteMany();
    await Product.deleteMany();

    const categories = await Category.insertMany([
      { name: 'Apparel', description: 'Clothing and accessories' },
      { name: 'Electronics', description: 'Electronic devices and gadgets' },
      { name: 'Home', description: 'Home goods and supplies' },
    ]);

    const products = await Product.insertMany([
      {
        name: 'Classic T-Shirt',
        description: 'A lightweight cotton t-shirt for everyday wear.',
        price: 19.99,
        category: categories[0]._id,
      },
      {
        name: 'Noise-Cancelling Headphones',
        description: 'Wireless headphones with deep bass and active noise cancellation.',
        price: 129.99,
        category: categories[1]._id,
      },
      {
        name: 'Ceramic Mug',
        description: 'A durable ceramic mug for coffee or tea.',
        price: 12.5,
        category: categories[2]._id,
      },
    ]);

    console.log(`Seeded ${categories.length} categories and ${products.length} products.`);
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
};

seedData();
