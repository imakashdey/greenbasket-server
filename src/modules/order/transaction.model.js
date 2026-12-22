"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Transaction = void 0;
const mongoose_1 = require("mongoose");
const transactionSchema = new mongoose_1.Schema({
    transactionId: { type: String, required: true, unique: true },
    orderId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Order', required: true },
    orderNumber: { type: String, required: true },
    customerId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User', required: true },
    customerName: { type: String, required: true },
    amount: { type: Number, required: true, min: 0 },
    status: {
        type: String,
        enum: ['Paid', 'Unpaid', 'Failed', 'Cancelled'],
        default: 'Unpaid',
    },
    paidAt: { type: Date, default: null },
}, { timestamps: true });
exports.Transaction = (0, mongoose_1.model)('Transaction', transactionSchema);
//# sourceMappingURL=transaction.model.js.map