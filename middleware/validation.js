const { body, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      status: 'fail',
      message: 'Validation failed',
      data: errors.array().map((error) => ({ field: error.path, message: error.msg })),
    });
  }
  next();
};

const registerValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Enter a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
];

const loginValidation = [
  body('email').isEmail().withMessage('Enter a valid email'),
  body('password').notEmpty().withMessage('Password is required'),
];

const productValidation = [
  body('name').trim().notEmpty().withMessage('Product name is required'),
  body('description').trim().notEmpty().withMessage('Product description is required'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('stock').isInt({ min: 0 }).withMessage('Stock must be a non-negative integer'),
  body('category').notEmpty().withMessage('Category is required'),
];

const productUpdateValidation = [
  body('name').optional().trim().notEmpty().withMessage('Product name is required'),
  body('description').optional().trim().notEmpty().withMessage('Product description is required'),
  body('price').optional().isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('stock').optional().isInt({ min: 0 }).withMessage('Stock must be a non-negative integer'),
  body('category').optional().notEmpty().withMessage('Category is required'),
  body('images').optional().isArray().withMessage('Images must be an array'),
];

const categoryValidation = [
  body('name').trim().notEmpty().withMessage('Category name is required'),
  body('description').trim().notEmpty().withMessage('Category description is required'),
];

const cartItemValidation = [
  body('productId').trim().notEmpty().withMessage('Product ID is required'),
  body('quantity').optional().isInt({ min: 1 }).withMessage('Quantity must be a positive integer'),
];

const orderValidation = [
  body('shippingAddress.street').trim().notEmpty().withMessage('Shipping street is required'),
  body('shippingAddress.city').trim().notEmpty().withMessage('Shipping city is required'),
  body('shippingAddress.state').trim().notEmpty().withMessage('Shipping state is required'),
  body('shippingAddress.zip').trim().notEmpty().withMessage('Shipping zip is required'),
  body('shippingAddress.country').trim().notEmpty().withMessage('Shipping country is required'),
];

module.exports = {
  handleValidationErrors,
  registerValidation,
  loginValidation,
  productValidation,
  productUpdateValidation,
  categoryValidation,
  cartItemValidation,
  orderValidation,
};
