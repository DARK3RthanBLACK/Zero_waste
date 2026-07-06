const { body } = require('express-validator');
// 1. Import the generic error catcher you already built!
const { validate } = require('./validator'); 

const listingRules = [
  body('foodItem')
    .notEmpty().withMessage('Food item name is required.'),
  
  body('quantity')
    .isInt({ min: 1 }).withMessage('Quantity must be at least 1.'),
  
  body('originalPrice')
    .isFloat({ min: 0 }).withMessage('Original price must be a positive number.'),
  
  body('discountPrice')
    .isFloat({ min: 0 }).withMessage('Discount price must be a positive number.')
    .custom((value, { req }) => {
      // parseFloat ensures we are comparing numbers, not strings
      if (parseFloat(value) >= parseFloat(req.body.originalPrice)) {
        throw new Error('Discount price must be mathematically lower than the original price.');
      }
      return true;
    })
];

// Export BOTH the rules and the error catcher so the router can use them easily
module.exports = { listingRules, validate };