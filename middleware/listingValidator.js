const { body } = require('express-validator');
const { validate } = require('./validator'); 

const listingRules = [
  body('foodItem').notEmpty().withMessage('Food item name is required.'),
  body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1.'),
  body('originalPrice').isFloat({ min: 0 }).withMessage('Original price must be positive.'),
  body('discountPrice').isFloat({ min: 0 }).withMessage('Discount price must be positive.')
    .custom((value, { req }) => {
      if (parseFloat(value) >= parseFloat(req.body.originalPrice)) {
        throw new Error('Discount price must be lower than original price.');
      }
      return true;
    }),
    
  // 🧭 Validate Latitude and Longitude
  body('longitude')
    .isFloat({ min: -180, max: 180 })
    .withMessage('Longitude must be between -180 and 180.'),
  body('latitude')
    .isFloat({ min: -90, max: 90 })
    .withMessage('Latitude must be between -90 and 90.')
];

module.exports = { listingRules, validate };