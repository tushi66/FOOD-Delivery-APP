import { body } from 'express-validator';

export const orderValidation = [
    body('customer')
        .notEmpty()
        .withMessage('Customer ID is required'),

    body('restaurant')
        .notEmpty()
        .withMessage('Restaurant ID is required'),

    body('items')
        .isArray({ min: 1 })
        .withMessage('At least one food item is required'),

    body('items.*.food')
        .notEmpty()
        .withMessage('Food ID is required'),

    body('items.*.quantity')
        .isInt({ min: 1 })
        .withMessage('Quantity must be at least 1'),

    body('deliveryAddress')
        .trim()
        .notEmpty()
        .withMessage('Delivery address is required'),

    body('paymentMethod')
        .optional()
        .isIn(['Cash', 'Online'])
        .withMessage('Invalid payment method')
];