import { body } from 'express-validator';

export const restaurantValidation = [
    body('name')
        .trim()
        .notEmpty()
        .withMessage('Restaurant name is required'),

    body('ownerName')
        .trim()
        .notEmpty()
        .withMessage('Owner name is required'),

    body('email')
        .trim()
        .isEmail()
        .withMessage('Please enter a valid email'),

    body('phone')
        .notEmpty()
        .withMessage('Phone is required'),

    body('address')
        .trim()
        .notEmpty()
        .withMessage('Address is required'),

    body('description')
        .trim()
        .notEmpty()
        .withMessage('Description is required')
];