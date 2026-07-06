const express = require('express');
const { registerUser, loginUser } = require('../controllers/authController');
// 1. Import our new rules and the validate function
const { registerRules, loginRules, validate } = require('../middleware/validator');

const authRouter = express.Router();

// 2. Drop the rules and the validator into the route
authRouter.post('/register', registerRules, validate, registerUser);
authRouter.post('/login', loginRules, validate, loginUser);

module.exports = authRouter;