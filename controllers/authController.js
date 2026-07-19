const jwt = require('jsonwebtoken');
const User = require('../models/user');
const AppError = require('../utils/AppError');
const { JWT_SECRET } = require('../config');

const signToken = (user) => {
  return jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, {
    expiresIn: '7d',
  });
};

const register = async (req, res, next) => {
  const { name, email, password } = req.body;
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return next(new AppError('Email is already registered', 400));
  }

  const user = await User.create({ name, email, password });
  const token = signToken(user);

  res.status(201).json({
    status: 'success',
    message: 'User registered successfully',
    data: { user: { id: user._id, name: user.name, email: user.email }, token },
  });
};

const login = async (req, res, next) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password))) {
    return next(new AppError('Invalid email or password', 401));
  }

  const token = signToken(user);
  res.status(200).json({
    status: 'success',
    message: 'User logged in successfully',
    data: { user: { id: user._id, name: user.name, email: user.email }, token },
  });
};

module.exports = { register, login };
