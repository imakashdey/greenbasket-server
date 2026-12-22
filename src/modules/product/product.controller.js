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
exports.removeProduct = exports.editProduct = exports.addProduct = exports.getMyStoreProducts = exports.getSingleProduct = exports.getProducts = void 0;
const express_1 = require("express");
const productService = __importStar(require("./product.service"));
const getProducts = async (req, res) => {
    try {
        const result = await productService.getAllProducts(req.query);
        return res.status(200).json({
            success: true,
            message: 'Products retrieved successfully',
            data: result.products,
            meta: result.meta,
        });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.getProducts = getProducts;
const getSingleProduct = async (req, res) => {
    try {
        const product = await productService.getProductById(req.params.id);
        return res.status(200).json({ success: true, data: product });
    }
    catch (error) {
        return res.status(404).json({ success: false, message: error.message });
    }
};
exports.getSingleProduct = getSingleProduct;
const getMyStoreProducts = async (req, res) => {
    try {
        const storeId = req.user?.storeId;
        if (!storeId) {
            return res.status(400).json({ success: false, message: 'No store assigned to this manager' });
        }
        const result = await productService.getAllProducts({ ...req.query, storeId });
        return res.status(200).json({
            success: true,
            data: result.products,
            meta: result.meta,
        });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.getMyStoreProducts = getMyStoreProducts;
const addProduct = async (req, res) => {
    try {
        const storeId = req.user?.storeId;
        if (!storeId) {
            return res.status(400).json({ success: false, message: 'No store assigned to this manager' });
        }
        const product = await productService.createProduct(req.body, storeId);
        return res.status(201).json({
            success: true,
            message: 'Product added successfully',
            data: product,
        });
    }
    catch (error) {
        return res.status(400).json({ success: false, message: error.message });
    }
};
exports.addProduct = addProduct;
const editProduct = async (req, res) => {
    try {
        const storeId = req.user?.storeId;
        if (!storeId) {
            return res.status(400).json({ success: false, message: 'No store assigned' });
        }
        const product = await productService.updateProduct(req.params.id, req.body, storeId);
        return res.status(200).json({
            success: true,
            message: 'Product updated successfully',
            data: product,
        });
    }
    catch (error) {
        const status = error.message.startsWith('Forbidden') ? 403 : 400;
        return res.status(status).json({ success: false, message: error.message });
    }
};
exports.editProduct = editProduct;
const removeProduct = async (req, res) => {
    try {
        const storeId = req.user?.storeId;
        if (!storeId) {
            return res.status(400).json({ success: false, message: 'No store assigned' });
        }
        await productService.deleteProduct(req.params.id, storeId);
        return res.status(200).json({
            success: true,
            message: 'Product deleted successfully',
        });
    }
    catch (error) {
        const status = error.message.startsWith('Forbidden') ? 403 : 400;
        return res.status(status).json({ success: false, message: error.message });
    }
};
exports.removeProduct = removeProduct;
//# sourceMappingURL=product.controller.js.map