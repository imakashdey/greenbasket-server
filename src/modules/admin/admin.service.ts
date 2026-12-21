import { User, UserRole } from '../user/user.model';
import { Product } from '../product/product.model';
import { Order } from '../order/order.model';
import { Transaction } from '../order/transaction.model';

export const getDashboardStats = async () => {
  const [revenueAgg, orderStatusAgg, userRoleAgg, totalProducts, lowStockProducts] =
    await Promise.all([
      Order.aggregate([
        { $match: { paymentStatus: 'Paid' } },
        {
          $group: {
            _id: null,
            totalRevenue: { $sum: '$totalAmount' },
            paidOrders: { $sum: 1 },
          },
        },
      ]),
      Order.aggregate([
        {
          $group: {
            _id: '$orderStatus',
            count: { $sum: 1 },
          },
        },
        { $sort: { count: -1 } },
      ]),
      User.aggregate([
        {
          $group: {
            _id: '$role',
            count: { $sum: 1 },
          },
        },
      ]),
      Product.countDocuments(),
      Product.find({ stock: { $lte: 10 } })
        .select('name stock price storeName category')
        .limit(10),
    ]);

  const totalOrders = orderStatusAgg.reduce((sum, item) => sum + item.count, 0);
  const totalUsers = userRoleAgg.reduce((sum, item) => sum + item.count, 0);

  return {
    totalRevenue: revenueAgg[0]?.totalRevenue || 0,
    paidOrders: revenueAgg[0]?.paidOrders || 0,
    totalOrders,
    totalUsers,
    totalProducts,
    orderStatusBreakdown: orderStatusAgg,
    userRoleBreakdown: userRoleAgg,
    lowStockProducts,
  };
};

export const getAllUsers = async () => {
  return User.find().select('-password').sort({ createdAt: -1 });
};

export const updateUserRole = async (userId: string, role: UserRole) => {
  const user = await User.findByIdAndUpdate(
    userId,
    { role },
    { new: true, runValidators: true }
  ).select('-password');

  if (!user) {
    throw new Error('User not found');
  }

  return user;
};

export const getAllTransactions = async (status?: string) => {
  const filter: Record<string, any> = {};
  if (status) {
    filter.status = status;
  }
  return Transaction.find(filter).sort({ createdAt: -1 });
};
