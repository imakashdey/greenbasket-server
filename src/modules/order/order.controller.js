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
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateOrderStatus = exports.getStoreOrders = exports.cancelOrder = exports.getMyOrders = exports.createOrder = void 0;
const express_1 = require("express");
const orderService = __importStar(require("./order.service"));
const createOrder = async (req, res) => {
    try {
        const { deliveryInfo, paymentMethod = 'COD' } = req.body;
        if (!deliveryInfo?.name || !deliveryInfo?.contactNumber || !deliveryInfo?.address) {
            return res.status(400).json({
                success: false,
                message: 'Delivery name, contact number, and address are required',
            });
        }
        const orders = await orderService.placeOrderFromCart(req.user.userId, deliveryInfo, paymentMethod);
        return res.status(201).json({
            success: true,
            message: 'Order placed successfully',
            data: orders,
        });
    }
    catch (error) {
        return res.status(400).json({ success: false, message: error.message });
    }
};
exports.createOrder = createOrder;
const getMyOrders = async (req, res) => {
    try {
        const orders = await orderService.getCustomerOrders(req.user.userId);
        return res.status(200).json({ success: true, data: orders });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.getMyOrders = getMyOrders;
const cancelOrder = async (req, res) => {
    try {
        const order = await orderService.cancelCustomerOrder(req.params.id, req.user.userId);
        return res.status(200).json({
            success: true,
            message: 'Order cancelled successfully',
            data: order,
        });
    }
    catch (error) {
        const status = error.message.startsWith('Forbidden') ? 403 : 400;
        return res.status(status).json({ success: false, message: error.message });
    }
};
exports.cancelOrder = cancelOrder;
const getStoreOrders = async (req, res) => {
    try {
        const storeId = req.user?.storeId;
        if (!storeId) {
            return res.status(400).json({ success: false, message: 'No store assigned' });
        }
        const orders = await orderService.getManagerOrders(storeId);
        return res.status(200).json({ success: true, data: orders });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.getStoreOrders = getStoreOrders;
const updateOrderStatus = async (req, res) => {
    try {
        const storeId = req.user?.storeId;
        if (!storeId) {
            return res.status(400).json({ success: false, message: 'No store assigned' });
        }
        const { orderStatus } = req.body;
        const order = await orderService.updateOrderStatusByManager(req.params.id, storeId, orderStatus);
        return res.status(200).json({
            success: true,
            message: 'Order status updated successfully',
            data: order,
        });
    }
    catch (error) {
        const status = error.message.startsWith('Forbidden') ? 403 : 400;
        return res.status(status).json({ success: false, message: error.message });
    }
};
exports.updateOrderStatus = updateOrderStatus;
//# sourceMappingURL=order.controller.js.map