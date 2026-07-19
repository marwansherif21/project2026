# E-Commerce Backend API

## Project Description

This project is an E-Commerce backend API built with **Node.js**, **Express**, **MongoDB**, and **Mongoose**. It supports authenticated product management, category management, shopping cart operations, and order checkout.

## Tech Stack

- **Node.js**
- **Express**
- **MongoDB**
- **Mongoose**
- **JWT** for authentication
- **bcryptjs** for password hashing
- **express-validator** for request validation
- **express-rate-limit** and **express-mongo-sanitize** for security
- **cors** for cross-origin support

## Features

- User registration and login with JWT authentication
- Categories API: create, read, update, delete categories
- Products API: create, read, update, delete products with category reference
- Cart API: add items, update quantities, remove items, clear cart
- Orders API: checkout cart, create orders, view orders, update order status
- Input validation and error handling for all routes

## Prerequisites

- **Node.js** v16 or newer
- **MongoDB** (local instance or MongoDB Atlas)
- **npm**

## Installation

```bash
git clone https://github.com/marwansherif21/project2026.git
cd project2026
npm install
```

Create a local `.env` file from the example:

Windows:

```powershell
copy .env.example .env
```

macOS / Linux:

```bash
cp .env.example .env
```

Then update `.env` with your MongoDB connection string and JWT secret.

## Run Commands

- Install dependencies: `npm install`
- Seed the database: `npm run seed`
- Start the server: `npm start`
- Start in development mode: `npm run dev`
- Run tests: `npm test`

## Environment Variables

| Variable | Description |
| --- | --- |
| `PORT` | Port for the Express server (default `5000`) |
| `NODE_ENV` | Application environment (`development`, `production`) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign JWT tokens |

## API Endpoints

### Authentication

| Method | URL | Description |
| --- | --- | --- |
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in and receive a JWT token |

### Categories

| Method | URL | Description |
| --- | --- | --- |
| GET | `/api/categories` | List all categories |
| GET | `/api/categories/:id` | Get category by ID |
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
| GET | `/api/cart` | Get the current user cart |
| POST | `/api/cart/items` | Add an item to the cart |
| PATCH | `/api/cart/items/:productId` | Update item quantity |
| DELETE | `/api/cart/items/:productId` | Remove an item from the cart |
| DELETE | `/api/cart` | Empty the cart |

### Orders

| Method | URL | Description |
| --- | --- | --- |
| POST | `/api/orders` | Checkout cart and create an order |
| GET | `/api/orders` | List all orders |
| GET | `/api/orders/:id` | Get order details |
| PATCH | `/api/orders/:id/status` | Update order status |

## Postman Collection

Use the exported Postman collection at `postman/ecommerce-api.postman_collection.json`.

## Project Structure

```text
project2026/
├── app.js                  # Express application entry point
├── config/                 # Configuration helpers
│   └── index.js            # Environment variable mapping
├── controllers/            # Route handler logic
│   ├── authController.js
│   ├── categoryController.js
│   ├── productsController.js
│   ├── cartController.js
│   └── ordersController.js
├── db/                     # Database connection logic
│   └── index.js
├── middleware/             # Middleware and validation
│   ├── auth.js
│   ├── errorHandler.js
│   ├── notFound.js
│   ├── asyncHandler.js
│   └── validation.js
├── models/                 # Mongoose schemas
│   ├── category.model.js
│   ├── product.model.js
│   ├── cart.model.js
│   ├── order.model.js
│   └── user.js
├── routes/                 # Express routes
│   ├── authRoutes.js
│   ├── categoryRoutes.js
│   ├── products.js
│   ├── cart.js
│   └── orders.js
├── seed.js                 # Sample data seed script
├── tests/                  # Automated tests
│   └── app.test.js
├── postman/                # Postman collection and environment
│   ├── ecommerce-api.postman_collection.json
│   └── ecommerce-api.postman_environment.json
├── .env.example            # Example environment file
├── package.json            # Project dependencies and scripts
└── README.md               # Project documentation
```

## Notes

- Do not commit `.env`; use `.env.example` as the template.
- Protected routes require `Authorization: Bearer <token>`.
- If local MongoDB is not running, the app will fail to connect.
- Use `npm run seed` only after configuring `MONGO_URI`.
