import express from 'express';
import upload from '../middleware/upload.js';

import validateRequest from '../middleware/validateRequest.js';
import { foodValidation } from '../middleware/foodValidation.js';


import { createFood , getAllFoods, getSingleFood , updateFood, deleteFood , searchFoods , filterFoods , sortFoods, getFoodsWithPagination } from '../controllers/foodcontroller.js';

const router = express.Router();

router.post('/', upload.single('image'), foodValidation, validateRequest, createFood);
router.get('/', getAllFoods);
router.get('/:id', getSingleFood);
router.put('/:id', updateFood);
router.delete('/:id', deleteFood);
router.get('/search', searchFoods);
router.get('/filter', filterFoods);
router.get('/sort', sortFoods);
router.get('/pagination', getFoodsWithPagination);


export default router;