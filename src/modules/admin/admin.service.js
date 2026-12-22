"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllTransactions = exports.updateUserRole = exports.getAllUsers = exports.getDashboardStats = void 0;
const user_model_1 = require("../user/user.model");
const product_model_1 = require("../product/product.model");
const order_model_1 = require("../order/order.model");
const transaction_model_1 = require("../order/transaction.model");
const getDashboardStats = async () => {
    const [revenueAgg, orderStatusAgg, userRoleAgg, totalProducts, lowStockProducts] = await Promise.all([
        order_model_1.Order.aggregate([
            { $match: { paymentStatus: 'Paid' } },
            {
                $group: {
                    _id: null,
                    totalRevenue: { $sum: '$totalAmount' },
                    paidOrders: { $sum: 1 },
                },
            },
        ]),
        order_model_1.Order.aggregate([
            {
                $group: {
                    _id: '$orderStatus',
                    count: { $sum: 1 },
                },
            },
            { $sort: { count: -1 } },
        ]),
        user_model_1.User.aggregate([
            {
                $group: {
                    _id: '$role',
                    count: { $sum: 1 },
                },
            },
        ]),
        product_model_1.Product.countDocuments(),
        product_model_1.Product.find({ stock: { $lte: 10 } })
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
exports.getDashboardStats = getDashboardStats;
const getAllUsers = async () => {
    return user_model_1.User.find().select('-password').sort({ createdAt: -1 });
};
exports.getAllUsers = getAllUsers;
const updateUserRole = async (userId, role) => {
    const user = await user_model_1.User.findByIdAndUpdate(userId, { role }, { new: true, runValidators: true }).select('-password');
    if (!user) {
        throw new Error('User not found');
    }
    return user;
};
exports.updateUserRole = updateUserRole;
const getAllTransactions = async (status) => {
    const filter = {};
    if (status) {
        filter.status = status;
    }
    return transaction_model_1.Transaction.find(filter).sort({ createdAt: -1 });
};
exports.getAllTransactions = getAllTransactions;
//# sourceMappingURL=admin.service.js.map