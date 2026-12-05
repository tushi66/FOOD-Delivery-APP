import express from 'express';
import upload from '../middleware/upload.js';
import { createDeliveryPartner , getAllDeliveryPartners, getSingleDeliveryPartner, updateDeliveryPartner, deleteDeliveryPartner } from '../controllers/deliverycontroller.js';

const router = express.Router();

router.post('/', upload.single('profileImage'), createDeliveryPartner);
router.get('/', getAllDeliveryPartners);
router.get('/:id', getSingleDeliveryPartner);
router.put('/:id', updateDeliveryPartner);
router.delete('/:id', deleteDeliveryPartner);

export default router;