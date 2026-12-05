import { body } from 'express-validator';

export const foodValidation = [
    body('name')
        .trim()
        .notEmpty()
        .withMessage('Food name is required'),

    body('restaurant')
        .notEmpty()
        .withMessage('Restaurant ID is required'),

    body('description')
        .trim()
        .notEmpty()
        .withMessage('Description is required'),

    body('price')
        .isFloat({ min: 0 })
        .withMessage('Price must be a positive number'),

    body('category')
        .trim()
        .notEmpty()
        .withMessage('Category is required')
];