import { Types } from 'mongoose';
import { User } from '../user/user.model';
import { Product } from '../product/product.model';
import { Order } from '../order/order.model';
import { Transaction } from '../order/transaction.model';

export const getAdminStats = async () => {
  const [
    totalCustomers,
    totalManagers,
    totalStoresArr,
    totalProducts,
    totalOrders,
    pendingOrders,
    deliveredOrders,
    revenueAgg,
  ] = await Promise.all([
    User.countDocuments({ role: 'customer' }),
    User.countDocuments({ role: 'manager' }),
    Product.distinct('storeId'),
    Product.countDocuments(),
    Order.countDocuments(),
    Order.countDocuments({ orderStatus: 'Pending' }),
    Order.countDocuments({ orderStatus: 'Delivered' }),
    Transaction.aggregate([
      { $match: { status: 'Paid' } },
      { $group: { _id: null, totalRevenue: { $sum: '$amount' } } },
    ]),
  ]);

  return {
    totalCustomers,
    totalManagers,
    totalStores: totalStoresArr.length,
    totalProducts,
    totalOrders,
    pendingOrders,
    deliveredOrders,
    totalRevenue: revenueAgg[0]?.totalRevenue || 0,
  };
};

export const getAllUsers = async (role?: string) => {
  const filter: Record<string, any> = role ? { role } : {};
  return User.find(filter).select('-password').sort({ createdAt: -1 });
};

export const updateUserRole = async (userId: string, role: string) => {
  const user = await User.findByIdAndUpdate(
    userId,
    { role },
    { new: true, runValidators: true }
  ).select('-password');
  if (!user) throw new Error('User not found');
  return user;
};

export const updateUserStatus = async (userId: string, isActive: boolean) => {
  const user = await User.findByIdAndUpdate(
    userId,
    { isActive },
    { new: true, runValidators: true }
  ).select('-password');
  if (!user) throw new Error('User not found');
  return user;
};

export const getAllTransactions = async (status?: string) => {
  const filter: Record<string, any> = status ? { status } : {};
  return Transaction.find(filter)
    .populate('customerId', 'name email')
    .populate('orderId', 'orderNumber totalAmount orderStatus')
    .sort({ createdAt: -1 });
};

export const getManagerOverview = async (storeId: string) => {
  const [
    totalProducts,
    availableProducts,
    lowStockProducts,
    outOfStockProducts,
    totalOrders,
    pendingOrders,
    completedOrders,
    salesAgg,
  ] = await Promise.all([
    Product.countDocuments({ storeId }),
    Product.countDocuments({ storeId, stock: { $gt: 0 } }),
    Product.countDocuments({ storeId, stock: { $gt: 0, $lte: 5 } }),
    Product.countDocuments({ storeId, stock: 0 }),
    Order.countDocuments({ storeId }),
    Order.countDocuments({ storeId, orderStatus: 'Pending' }),
    Order.countDocuments({ storeId, orderStatus: 'Delivered' }),
    Order.aggregate([
      {
        $match: {
          storeId: new Types.ObjectId(storeId),
          orderStatus: { $ne: 'Cancelled' },
        },
      },
      { $group: { _id: null, totalSales: { $sum: '$totalAmount' } } },
    ]),
  ]);

  return {
    totalProducts,
    availableProducts,
    lowStockProducts,
    outOfStockProducts,
    totalOrders,
    pendingOrders,
    completedOrders,
    totalSales: salesAgg[0]?.totalSales || 0,
  };
};

export const getCustomerOverview = async (customerId: string) => {
  const [totalOrders, pendingOrders, completedOrders, cancelledOrders, recentOrders] =
    await Promise.all([
      Order.countDocuments({ customerId }),
      Order.countDocuments({ customerId, orderStatus: 'Pending' }),
      Order.countDocuments({ customerId, orderStatus: 'Delivered' }),
      Order.countDocuments({ customerId, orderStatus: 'Cancelled' }),
      Order.find({ customerId }).sort({ createdAt: -1 }).limit(5),
    ]);

  return {
    totalOrders,
    pendingOrders,
    completedOrders,
    cancelledOrders,
    recentOrders,
  };
};
