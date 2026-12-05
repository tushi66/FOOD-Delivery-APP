import express from 'express';
import upload from '../middleware/upload.js';

import { createRestaurant, getAllRestaurants , getSingleRestaurant, updateRestaurant, deleteRestaurant } from '../controllers/resturentcontroller.js';

import validateRequest from '../middleware/validateRequest.js';
import { restaurantValidation } from '../middleware/restaurantValidation.js';

const router = express.Router();

router.post('/', upload.single('image'),  restaurantValidation, validateRequest, createRestaurant);
router.get('/', getAllRestaurants);
router.get('/:id', getSingleRestaurant);
router.put('/:id', updateRestaurant);
router.delete('/:id', deleteRestaurant);

export default router;