const { body, param, query, validationResult } = require('express-validator');
const mongoose = require('mongoose');

// Validation middleware to check for errors
const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: 'Validation errors',
            errors: errors.array().map(err => ({
                field: err.path,
                message: err.msg
            }))
        });
    }
    next();
};

// Custom validator for MongoDB ObjectId
const isValidObjectId = (value) => {
    if (!mongoose.Types.ObjectId.isValid(value)) {
        throw new Error('Invalid ID format');
    }
    return true;
};

// Message validation
const messageValidation = [
    body('message')
        .trim()
        .notEmpty().withMessage('Message is required')
        .isLength({ min: 1, max: 1000 }).withMessage('Message must be between 1 and 1000 characters'),

    validate
];

// Add to cart validation
const addToCartValidation = [
    body('productId')
        .notEmpty().withMessage('Product ID is required')
        .custom(isValidObjectId),

    body('quantity')
        .optional()
        .isInt({ min: 1, max: 100 }).withMessage('Quantity must be between 1 and 100')
        .toInt(),

    body('size')
        .optional()
        .trim()
        .isIn(['XS', 'S', 'M', 'L', 'XL', 'XXL']).withMessage('Invalid size'),

    body('color')
        .optional()
        .trim()
        .isLength({ max: 50 }).withMessage('Color name too long'),

    validate
];

// Update cart validation
const updateCartValidation = [
    body('productId')
        .notEmpty().withMessage('Product ID is required')
        .custom(isValidObjectId),

    body('quantity')
        .isInt({ min: 0, max: 100 }).withMessage('Quantity must be between 0 and 100')
        .toInt(),

    validate
];

// Remove from cart validation
const removeFromCartValidation = [
    body('productId')
        .notEmpty().withMessage('Product ID is required')
        .custom(isValidObjectId),

    validate
];

// Product search validation
const searchProductsValidation = [
    query('query')
        .optional()
        .trim()
        .isLength({ max: 200 }).withMessage('Search query too long'),

    query('category')
        .optional()
        .trim()
        .isIn(['tops', 'bottoms', 'dresses', 'outerwear', 'accessories', 'shoes'])
        .withMessage('Invalid category'),

    query('gender')
        .optional()
        .trim()
        .isIn(['men', 'women', 'unisex'])
        .withMessage('Invalid gender'),

    query('minPrice')
        .optional()
        .isFloat({ min: 0 }).withMessage('Minimum price must be a positive number')
        .toFloat(),

    query('maxPrice')
        .optional()
        .isFloat({ min: 0 }).withMessage('Maximum price must be a positive number')
        .toFloat(),

    query('limit')
        .optional()
        .isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100')
        .toInt(),

    query('offset')
        .optional()
        .isInt({ min: 0 }).withMessage('Offset must be a positive number')
        .toInt(),

    validate
];

// Payment validation
const paymentValidation = [
    body('paymentMethod')
        .trim()
        .notEmpty().withMessage('Payment method is required')
        .isIn(['COD', 'MOMO', 'momo', 'cod']).withMessage('Invalid payment method')
        .toUpperCase(),

    validate
];

// Budget update validation
const updateBudgetValidation = [
    body('min')
        .optional()
        .isFloat({ min: 0 }).withMessage('Minimum budget must be a positive number')
        .toFloat(),

    body('max')
        .optional()
        .isFloat({ min: 0 }).withMessage('Maximum budget must be a positive number')
        .toFloat(),

    validate
];

module.exports = {
    messageValidation,
    addToCartValidation,
    updateCartValidation,
    removeFromCartValidation,
    searchProductsValidation,
    paymentValidation,
    updateBudgetValidation,
    validate
};
