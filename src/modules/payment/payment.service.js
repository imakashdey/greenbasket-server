"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyStripePayment = exports.createStripeCheckoutSession = void 0;
const stripe_1 = __importDefault(require("stripe"));
const order_model_1 = require("../order/order.model");
const transaction_model_1 = require("../order/transaction.model");
const getStripe = () => {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) {
        throw new Error('STRIPE_SECRET_KEY is missing in .env file');
    }
    return new stripe_1.default(key);
};
// ১. Stripe Checkout Session তৈরি করা
const createStripeCheckoutSession = async (orderId, customerId) => {
    const order = await order_model_1.Order.findById(orderId);
    if (!order) {
        throw new Error('Order not found');
    }
    if (order.customerId.toString() !== customerId) {
        throw new Error('Forbidden: You can only pay for your own order');
    }
    if (order.paymentStatus === 'Paid') {
        throw new Error('This order is already paid');
    }
    const clientUrl = process.env.CLIENT_URL || 'http://localhost:3000';
    const lineItems = order.items.map((item) => ({
        price_data: {
            currency: 'bdt', // কারেন্সি এরর দিলে 'usd' করে দেবেন
            product_data: {
                name: item.name,
                images: item.imageUrl ? [item.imageUrl] : [],
            },
            unit_amount: Math.round(item.price * 100),
        },
        quantity: item.quantity,
    }));
    if (order.deliveryCharge > 0) {
        lineItems.push({
            price_data: {
                currency: 'bdt',
                product_data: {
                    name: 'Delivery Charge',
                    images: [],
                },
                unit_amount: Math.round(order.deliveryCharge * 100),
            },
            quantity: 1,
        });
    }
    const session = await getStripe().checkout.sessions.create({
        payment_method_types: ['card'],
        mode: 'payment',
        line_items: lineItems,
        metadata: {
            orderId: order._id.toString(),
            orderNumber: order.orderNumber,
        },
        success_url: `${clientUrl}/payment/success?session_id={CHECKOUT_SESSION_ID}&order_id=${order._id}`,
        cancel_url: `${clientUrl}/payment/cancel?order_id=${order._id}`,
    });
    order.paymentMethod = 'STRIPE';
    await order.save();
    return {
        checkoutUrl: session.url,
        sessionId: session.id,
    };
};
exports.createStripeCheckoutSession = createStripeCheckoutSession;
// ২. পেমেন্ট সফল হওয়ার পর ভেরিফাই করা
const verifyStripePayment = async (sessionId) => {
    const session = await getStripe().checkout.sessions.retrieve(sessionId);
    if (session.payment_status !== 'paid') {
        throw new Error('Payment not completed yet');
    }
    const orderId = session.metadata?.orderId;
    if (!orderId) {
        throw new Error('Order ID missing in Stripe session metadata');
    }
    const order = await order_model_1.Order.findById(orderId);
    if (!order) {
        throw new Error('Order not found');
    }
    order.paymentStatus = 'Paid';
    order.paymentMethod = 'STRIPE';
    order.orderStatus = order.orderStatus === 'Pending' ? 'Confirm' : order.orderStatus;
    order.transactionId = session.payment_intent || session.id;
    await order.save();
    await transaction_model_1.Transaction.findOneAndUpdate({ orderId: order._id }, {
        transactionId: order.transactionId,
        status: 'Paid',
        paidAt: new Date(),
    });
    return order;
};
exports.verifyStripePayment = verifyStripePayment;
//# sourceMappingURL=payment.service.js.map