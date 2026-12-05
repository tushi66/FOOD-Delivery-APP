import express from 'express';
import { createOrder , getAllOrders , getSingleOrder , updateOrderStatus, deleteOrder, assignDeliveryPartner , trackOrder, getRestaurantOrders, getCustomerOrders, getDeliveryPartnerOrders} from '../controllers/orderController.js';

import validateRequest from '../middleware/validateRequest.js';
import { orderValidation } from '../middleware/orderValidation.js';

const router = express.Router();

router.post('/', orderValidation, validateRequest, createOrder);
router.get('/', getAllOrders);
router.get('/:id', getSingleOrder);
router.put('/:id/status', updateOrderStatus);
router.delete('/:id', deleteOrder);
router.put('/:id/assign-delivery', assignDeliveryPartner);
router.get('/:id/track', trackOrder);
router.get('/restaurant/:restaurantId', getRestaurantOrders);
router.get('/customer/:customerId', getCustomerOrders);
router.get('/delivery-partner/:deliveryPartnerId', getDeliveryPartnerOrders);

export default router;