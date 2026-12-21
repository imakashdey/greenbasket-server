import { Router } from 'express';
import { getCart, addItem, updateItem, removeItem, clearCart } from './cart.controller';
import { verifyAuth } from '../../middlewares/auth.middleware';

const router = Router();

// সব কার্ট রাউটেই লগইন থাকা বাধ্যতামূলক
router.use(verifyAuth);

router.get('/', getCart);
router.post('/add', addItem);
router.patch('/:productId', updateItem);
router.delete('/clear', clearCart); // /:productId এর আগে রাখতে হবে
router.delete('/:productId', removeItem);

export const cartRoutes = router;
