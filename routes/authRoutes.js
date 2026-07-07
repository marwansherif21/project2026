const express = require('express');
const router = express.Router();
const asyncHandler = require('../middleware/asyncHandler');
const { register, login } = require('../controllers/authController');
const { registerValidation, loginValidation, handleValidationErrors } = require('../middleware/validation');

router.post('/register', registerValidation, handleValidationErrors, asyncHandler(register));
router.post('/login', loginValidation, handleValidationErrors, asyncHandler(login));

module.exports = router;
