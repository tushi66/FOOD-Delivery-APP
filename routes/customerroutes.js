
import express from 'express';

import { registerCustomer, loginCustomer, getCustomerProfile ,updateCustomer, deleteCustomer } from '../controllers/customercontroller.js';

import authMiddleware from '../middleware/authmiddleware.js';
import authorizeRoles from '../middleware/authorizeRoles.js';
import validateRequest from '../middleware/validateRequest.js';
import { registerValidation, loginValidation } from '../middleware/customerValidation.js';



const router = express.Router();


router.post('/register', registerValidation, validateRequest, registerCustomer);
router.post('/login', loginValidation, validateRequest, loginCustomer);
router.get('/profile', authMiddleware, authorizeRoles('customer'), getCustomerProfile);
router.put('/profile', authMiddleware, authorizeRoles('customer'), updateCustomer);
router.delete('/profile', authMiddleware, authorizeRoles('customer'), deleteCustomer);

export default router;
