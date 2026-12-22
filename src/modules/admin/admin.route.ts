import { Router } from 'express';
import {
  getStats,
  getUsers,
  changeUserRole,
  toggleUserStatus,
  getTransactions,
  getManagerDashboardStats,
  getCustomerDashboardStats,
} from './admin.controller';
import { verifyAuth, authorizeRoles } from '../../middlewares/auth.middleware';

const router = Router();

router.use(verifyAuth);

// Manager & Customer overview stats
router.get('/manager-stats', authorizeRoles('manager'), getManagerDashboardStats);
router.get('/customer-stats', authorizeRoles('customer'), getCustomerDashboardStats);

// Admin only routes
router.use(authorizeRoles('admin'));
router.get('/stats', getStats);
router.get('/users', getUsers);
router.patch('/users/:id/role', changeUserRole);
router.patch('/users/:id/status', toggleUserStatus);
router.get('/transactions', getTransactions);

export const adminRoutes = router;
