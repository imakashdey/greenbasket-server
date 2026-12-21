import { Router } from 'express';
import { initPayment, confirmPayment } from './payment.controller';
import { verifyAuth } from '../../middlewares/auth.middleware';

const router = Router();

router.use(verifyAuth);

router.post('/create-checkout-session', initPayment);
router.post('/verify', confirmPayment);

export const paymentRoutes = router;
