import { Router } from 'express';
import {
  createOrder,
  getMyOrders,
  cancelOrder,
  getStoreOrders,
  updateOrderStatus,
} from './order.controller';
import { verifyAuth, authorizeRoles } from '../../middlewares/auth.middleware';

const router = Router();

router.use(verifyAuth);

// Customer routes
router.post('/', createOrder);
router.get('/my-orders', getMyOrders);
router.patch('/:id/cancel', cancelOrder);

// Store Manager routes
router.get('/store-orders', authorizeRoles('manager'), getStoreOrders);
router.patch('/:id/status', authorizeRoles('manager'), updateOrderStatus);

export const orderRoutes = router;
