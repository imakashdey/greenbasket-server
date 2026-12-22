"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Order = void 0;
const mongoose_1 = require("mongoose");
const orderSchema = new mongoose_1.Schema({
    orderNumber: { type: String, required: true, unique: true },
    customerId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User', required: true },
    customerName: { type: String, required: true },
    storeId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Store', required: true },
    storeName: { type: String, required: true },
    items: [
        {
            productId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Product', required: true },
            name: { type: String, required: true },
            imageUrl: { type: String, required: true },
            unit: { type: String, required: true },
            price: { type: Number, required: true, min: 0 },
            quantity: { type: Number, required: true, min: 1 },
        },
    ],
    deliveryInfo: {
        name: { type: String, required: true },
        contactNumber: { type: String, required: true },
        address: { type: String, required: true },
    },
    subtotal: { type: Number, required: true, min: 0 },
    discount: { type: Number, default: 0, min: 0 },
    deliveryCharge: { type: Number, default: 0, min: 0 },
    totalAmount: { type: Number, required: true, min: 0 },
    paymentMethod: {
        type: String,
        enum: ['COD', 'STRIPE', 'SSLCOMMERZ'],
        default: 'COD',
    },
    paymentStatus: {
        type: String,
        enum: ['Paid', 'Unpaid'],
        default: 'Unpaid',
    },
    orderStatus: {
        type: String,
        enum: [
            'Pending',
            'Confirm',
            'Processing',
            'Ready for Delivery',
            'Out for Delivery',
            'Delivered',
            'Cancelled',
        ],
        default: 'Pending',
    },
    transactionId: { type: String, default: '' },
}, { timestamps: true });
exports.Order = (0, mongoose_1.model)('Order', orderSchema);
//# sourceMappingURL=order.model.js.map