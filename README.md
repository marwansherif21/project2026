# project2026

## Project Description

project2026 is an E-Commerce Backend API built with **Node.js**, **Express.js**, **MongoDB**, and **Mongoose**. It provides endpoints for managing categories, products, shopping cart operations, and order checkout with authenticated access.

## Tech Stack

- **Node.js**
- **Express.js**
- **MongoDB**
- **Mongoose**

## Features

- Categories API: create, read, update, delete categories
- Products API: create, read, update, delete products with category reference
- Cart API: add items, update quantities, remove items, clear cart
- Orders API: checkout from cart, create orders, view orders, update order status
- JWT authentication for protected routes
- Request validation with `express-validator`

## Prerequisites

- **Node.js** v16 or newer
- **MongoDB** (local instance or Atlas)
- **npm** (or **yarn**)

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/marwansherif21/project2026.git
   cd project2026
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file from the example:
   ```bash
   copy .env.example .env
   ```
4. Update `.env` with your MongoDB connection string and JWT secret.
5. Seed the database with sample categories and products:
   ```bash
   npm run seed
   ```
6. Start the development server:
   ```bash
   npm run dev
   ```

## Environment Variables

| Variable | Description |
| --- | --- |
| `PORT` | Port for the Express server (default `5000`) |
| `NODE_ENV` | Application environment (`development`, `production`) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key used to sign JWT tokens |

## API Endpoints

### Categories

| Method | URL | Description |
| --- | --- | --- |
| GET | `/api/categories` | List all categories |
| GET | `/api/categories/:id` | Get a category by ID |
| POST | `/api/categories` | Create a new category | 
| PATCH | `/api/categories/:id` | Update a category |
| DELETE | `/api/categories/:id` | Delete a category |

### Products

| Method | URL | Description |
| --- | --- | --- |
| GET | `/api/products` | List all products |
| GET | `/api/products/:id` | Get product details |
| POST | `/api/products` | Create a new product |
| PATCH | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |

### Cart

| Method | URL | Description |
| --- | --- | --- |
| GET | `/api/cart` | Get current user cart |
| POST | `/api/cart/items` | Add an item to the cart |
| PATCH | `/api/cart/items/:productId` | Update item quantity |
| DELETE | `/api/cart/items/:productId` | Remove an item from the cart |
| DELETE | `/api/cart` | Empty the cart |

### Orders

| Method | URL | Description |
| --- | --- | --- |
| POST | `/api/orders` | Checkout and create an order from cart |
| GET | `/api/orders` | List all orders |
| GET | `/api/orders/:id` | Get order details |
| PATCH | `/api/orders/:id` | Update order status |

## Project Structure

```text
project2026/
├── app.js                  # Express app entry point
├── config/                 # Configuration helpers
│   └── index.js            # Environment variable mapping
├── controllers/            # Route handlers
│   ├── authController.js
│   ├── categoryController.js
│   ├── productsController.js
│   ├── cartController.js
│   └── ordersController.js
├── db/                     # Database connection logic
│   └── index.js
├── middleware/             # Express middleware and validation
│   ├── auth.js
│   ├── errorHandler.js
│   ├── notFound.js
│   ├── asyncHandler.js
│   └── validation.js
├── models/                 # Mongoose schemas
│   ├── category.js
│   ├── product.js
│   ├── cart.js
│   └── order.model.js
├── routes/                 # Express routes
│   ├── authRoutes.js
│   ├── categoryRoutes.js
│   ├── products.js
│   ├── cart.js
│   └── orders.js
├── seed.js                 # Seed script for sample data
├── tests/                  # Automated tests
│   └── app.test.js
├── .env.example            # Example environment variables
├── package.json            # Project scripts and dependencies
└── README.md               # Project documentation
```

## Notes

- Protected routes require a valid JWT token in `Authorization: Bearer <token>`.
- The order checkout flow verifies stock, creates an order, decrements product stock, and clears the cart.
- Use `npm run seed` to populate initial categories and products.
