import { Router } from 'express';
import {
  dashboardStats,
  getUsers,
  changeUserRole,
  getTransactions,
} from './admin.controller';
import { verifyAuth, authorizeRoles } from '../../middlewares/auth.middleware';

const router = Router();

router.use(verifyAuth, authorizeRoles('admin'));

router.get('/stats', dashboardStats);
router.get('/users', getUsers);
router.patch('/users/:id/role', changeUserRole);
router.get('/transactions', getTransactions);

export const adminRoutes = router;
