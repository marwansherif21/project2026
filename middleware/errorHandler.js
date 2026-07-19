const AppError = require('../utils/AppError');

const handleCastError = (err) => {
  const message = `Invalid ID format: ${err.value}`;
  return new AppError(message, 400);
};

const handleValidationError = (err) => {
  const errors = Object.values(err.errors).map((error) => error.message);
  return new AppError(errors.join(', '), 400);
};

const handleDuplicateError = (err) => {
  const field = Object.keys(err.keyValue).join(', ');
  const value = Object.values(err.keyValue).join(', ');
  const message = `Duplicate field value: ${field} (${value}). Please use another value.`;
  return new AppError(message, 409);
};

const errorHandler = (err, req, res, next) => {
  let error = err;

  if (err.name === 'CastError' && err.kind === 'ObjectId') {
    error = handleCastError(err);
  } else if (err.name === 'ValidationError') {
    error = handleValidationError(err);
  } else if (err.code === 11000) {
    error = handleDuplicateError(err);
  } else if (!(err instanceof AppError)) {
    error = new AppError(err.message || 'Server Error', 500);
  }

  res.status(error.statusCode).json({
    status: error.status,
    message: error.message,
    data: null,
    stack: process.env.NODE_ENV === 'production' ? undefined : error.stack,
  });
};

module.exports = { errorHandler };
