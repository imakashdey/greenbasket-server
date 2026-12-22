"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateOrderStatusByManager = exports.getManagerOrders = exports.cancelCustomerOrder = exports.getCustomerOrders = exports.placeOrderFromCart = void 0;
const order_model_1 = require("./order.model");
const transaction_model_1 = require("./transaction.model");
const cart_model_1 = require("../cart/cart.model");
const product_model_1 = require("../product/product.model");
const user_model_1 = require("../user/user.model");
const generateOrderNumber = () => {
    const random = Math.floor(100000 + Math.random() * 900000);
    return `GB-${Date.now().toString().slice(-6)}-${random}`;
};
const placeOrderFromCart = async (customerId, deliveryInfo, paymentMethod = 'COD') => {
    const cart = await cart_model_1.Cart.findOne({ userId: customerId });
    if (!cart || cart.items.length === 0) {
        throw new Error('Your cart is empty');
    }
    const user = await user_model_1.User.findById(customerId);
    if (!user) {
        throw new Error('User not found');
    }
    const itemsByStore = {};
    for (const item of cart.items) {
        const product = await product_model_1.Product.findById(item.productId);
        if (!product || product.stock < item.quantity) {
            throw new Error(`Insufficient stock for ${item.name}`);
        }
        const storeKey = item.storeId.toString();
        if (!itemsByStore[storeKey]) {
            itemsByStore[storeKey] = [];
        }
        itemsByStore[storeKey].push(item);
    }
    const deliveryCharge = 60;
    const createdOrders = [];
    for (const storeKey of Object.keys(itemsByStore)) {
        const storeItems = itemsByStore[storeKey];
        const subtotal = storeItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const discount = 0;
        const totalAmount = subtotal - discount + deliveryCharge;
        const orderNumber = generateOrderNumber();
        const transactionId = `TXN-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
        const order = await order_model_1.Order.create({
            orderNumber,
            customerId: user._id,
            customerName: user.name,
            storeId: storeItems[0].storeId,
            storeName: storeItems[0].storeName,
            items: storeItems.map((i) => ({
                productId: i.productId,
                name: i.name,
                imageUrl: i.imageUrl,
                unit: i.unit,
                price: i.price,
                quantity: i.quantity,
            })),
            deliveryInfo,
            subtotal,
            discount,
            deliveryCharge,
            totalAmount,
            paymentMethod,
            paymentStatus: 'Unpaid',
            orderStatus: 'Pending',
            transactionId,
        });
        await transaction_model_1.Transaction.create({
            transactionId,
            orderId: order._id,
            orderNumber: order.orderNumber,
            customerId: user._id,
            customerName: user.name,
            amount: totalAmount,
            status: 'Unpaid',
        });
        for (const item of storeItems) {
            await product_model_1.Product.findByIdAndUpdate(item.productId, {
                $inc: { stock: -item.quantity },
            });
        }
        createdOrders.push(order);
    }
    cart.items = [];
    await cart.save();
    return createdOrders;
};
exports.placeOrderFromCart = placeOrderFromCart;
const getCustomerOrders = async (customerId) => {
    return order_model_1.Order.find({ customerId }).sort({ createdAt: -1 });
};
exports.getCustomerOrders = getCustomerOrders;
const cancelCustomerOrder = async (orderId, customerId) => {
    const order = await order_model_1.Order.findById(orderId);
    if (!order) {
        throw new Error('Order not found');
    }
    if (order.customerId.toString() !== customerId) {
        throw new Error('Forbidden: You can only cancel your own orders');
    }
    if (['Delivered', 'Cancelled', 'Out for Delivery'].includes(order.orderStatus)) {
        throw new Error(`Cannot cancel order with status: ${order.orderStatus}`);
    }
    order.orderStatus = 'Cancelled';
    await order.save();
    for (const item of order.items) {
        await product_model_1.Product.findByIdAndUpdate(item.productId, {
            $inc: { stock: item.quantity },
        });
    }
    await transaction_model_1.Transaction.findOneAndUpdate({ orderId: order._id }, { status: 'Cancelled' });
    return order;
};
exports.cancelCustomerOrder = cancelCustomerOrder;
const getManagerOrders = async (storeId) => {
    return order_model_1.Order.find({ storeId }).sort({ createdAt: -1 });
};
exports.getManagerOrders = getManagerOrders;
const updateOrderStatusByManager = async (orderId, storeId, orderStatus) => {
    const order = await order_model_1.Order.findById(orderId);
    if (!order) {
        throw new Error('Order not found');
    }
    if (order.storeId.toString() !== storeId) {
        throw new Error('Forbidden: You can only update orders from your own store');
    }
    order.orderStatus = orderStatus;
    if (orderStatus === 'Delivered' && order.paymentMethod === 'COD') {
        order.paymentStatus = 'Paid';
        await transaction_model_1.Transaction.findOneAndUpdate({ orderId: order._id }, { status: 'Paid', paidAt: new Date() });
    }
    await order.save();
    return order;
};
exports.updateOrderStatusByManager = updateOrderStatusByManager;
//# sourceMappingURL=order.service.js.map