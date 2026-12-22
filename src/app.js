"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importStar(require("express"));
const cors_1 = __importDefault(require("cors"));
const auth_route_1 = require("./modules/auth/auth.route");
const product_route_1 = require("./modules/product/product.route");
const cart_route_1 = require("./modules/cart/cart.route");
const order_route_1 = require("./modules/order/order.route");
const payment_route_1 = require("./modules/payment/payment.route");
const admin_route_1 = require("./modules/admin/admin.route");
const ai_route_1 = require("./modules/ai/ai.route");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use(auth_route_1.authRoutes);
app.use((0, cors_1.default)({
    origin: [process.env.CLIENT_URL, 'http://localhost:3000', 'http://localhost:5173'],
    credentials: true,
}));
app.use('/api/auth', auth_route_1.authRoutes);
app.use('/api/products', product_route_1.productRoutes);
app.use('/api/cart', cart_route_1.cartRoutes);
app.use('/api/orders', order_route_1.orderRoutes);
app.use('/api/payments', payment_route_1.paymentRoutes);
app.use('/api/admin', admin_route_1.adminRoutes);
app.use('/api/ai', ai_route_1.aiRoutes);
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'GreenBasket Server is running smoothly!',
    });
});
exports.default = app;
//# sourceMappingURL=app.js.map