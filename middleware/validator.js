const { body, validationResult } = require('express-validator');

// 1. Rules for Registration
const registerRules = [
  body('email')
    .isEmail()
    .withMessage('Please provide a valid email address.')
    .normalizeEmail(), // Converts Test@Email.com to test@email.com
  
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long.')
    .isAlphanumeric()
    .withMessage('Password must contain only letters and numbers.'),
  
  body('role')
    .optional()
    .isIn(['restaurant', 'consumer'])
    .withMessage('Role must be either restaurant or consumer.')
];

// 2. Rules for Login
const loginRules = [
  body('email')
    .isEmail()
    .withMessage('Please provide a valid email address.')
    .normalizeEmail(),
    
  body('password')
    .notEmpty()
    .withMessage('Password is required.')
];

// 3. The Error Catcher
// This middleware runs after the rules. If any rule failed, it stops the request.
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    // Send a 400 Bad Request with the array of specific errors
    return res.status(400).json({ errors: errors.array() });
  }
  // If the data is completely clean, pass it to the controller!
  next(); 
};

module.exports = { registerRules, loginRules, validate };