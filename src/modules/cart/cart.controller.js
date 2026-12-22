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
exports.clearCart = exports.removeItem = exports.updateItem = exports.addItem = exports.getCart = void 0;
const express_1 = require("express");
const cartService = __importStar(require("./cart.service"));
const getCart = async (req, res) => {
    try {
        const data = await cartService.getUserCart(req.user.userId);
        return res.status(200).json({ success: true, data });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.getCart = getCart;
const addItem = async (req, res) => {
    try {
        const { productId, quantity = 1 } = req.body;
        const data = await cartService.addToCart(req.user.userId, productId, Number(quantity));
        return res.status(200).json({
            success: true,
            message: 'Product added to cart',
            data,
        });
    }
    catch (error) {
        return res.status(400).json({ success: false, message: error.message });
    }
};
exports.addItem = addItem;
const updateItem = async (req, res) => {
    try {
        const { productId } = req.params;
        const { quantity } = req.body;
        const data = await cartService.updateCartItemQuantity(req.user.userId, productId, Number(quantity));
        return res.status(200).json({
            success: true,
            message: 'Cart quantity updated',
            data,
        });
    }
    catch (error) {
        return res.status(400).json({ success: false, message: error.message });
    }
};
exports.updateItem = updateItem;
const removeItem = async (req, res) => {
    try {
        const { productId } = req.params;
        const data = await cartService.removeCartItem(req.user.userId, productId);
        return res.status(200).json({
            success: true,
            message: 'Product removed from cart',
            data,
        });
    }
    catch (error) {
        return res.status(400).json({ success: false, message: error.message });
    }
};
exports.removeItem = removeItem;
const clearCart = async (req, res) => {
    try {
        const data = await cartService.clearUserCart(req.user.userId);
        return res.status(200).json({
            success: true,
            message: 'Cart cleared',
            data,
        });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.clearCart = clearCart;
//# sourceMappingURL=cart.controller.js.map