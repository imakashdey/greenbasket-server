"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.clearUserCart = exports.removeCartItem = exports.updateCartItemQuantity = exports.addToCart = exports.getUserCart = void 0;
const cart_model_1 = require("./cart.model");
const product_model_1 = require("../product/product.model");
const formatCartResponse = (cart) => {
    const items = cart?.items || [];
    const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return {
        items,
        totalQuantity,
        totalPrice,
    };
};
const getUserCart = async (userId) => {
    let cart = await cart_model_1.Cart.findOne({ userId });
    if (!cart) {
        cart = await cart_model_1.Cart.create({ userId, items: [] });
    }
    return formatCartResponse(cart);
};
exports.getUserCart = getUserCart;
const addToCart = async (userId, productId, quantity = 1) => {
    const product = await product_model_1.Product.findById(productId);
    if (!product) {
        throw new Error('Product not found');
    }
    if (product.stock < quantity) {
        throw new Error('Insufficient stock for this product');
    }
    const effectivePrice = product.discountedPrice && product.discountedPrice > 0
        ? product.discountedPrice
        : product.price;
    let cart = await cart_model_1.Cart.findOne({ userId });
    if (!cart) {
        cart = await cart_model_1.Cart.create({ userId, items: [] });
    }
    const existingIndex = cart.items.findIndex((item) => item.productId.toString() === productId);
    if (existingIndex > -1) {
        const newQuantity = cart.items[existingIndex].quantity + quantity;
        if (product.stock < newQuantity) {
            throw new Error(`Only ${product.stock} items available in stock`);
        }
        cart.items[existingIndex].quantity = newQuantity;
        cart.items[existingIndex].price = effectivePrice;
    }
    else {
        cart.items.push({
            productId: product._id,
            name: product.name,
            imageUrl: product.imageUrl,
            storeId: product.storeId,
            storeName: product.storeName,
            unit: product.unit,
            price: effectivePrice,
            quantity,
        });
    }
    await cart.save();
    return formatCartResponse(cart);
};
exports.addToCart = addToCart;
const updateCartItemQuantity = async (userId, productId, quantity) => {
    if (quantity < 1) {
        throw new Error('Quantity must be at least 1');
    }
    const product = await product_model_1.Product.findById(productId);
    if (!product) {
        throw new Error('Product not found');
    }
    if (product.stock < quantity) {
        throw new Error(`Only ${product.stock} items available in stock`);
    }
    const cart = await cart_model_1.Cart.findOne({ userId });
    if (!cart) {
        throw new Error('Cart not found');
    }
    const item = cart.items.find((i) => i.productId.toString() === productId);
    if (!item) {
        throw new Error('Product not found in cart');
    }
    item.quantity = quantity;
    await cart.save();
    return formatCartResponse(cart);
};
exports.updateCartItemQuantity = updateCartItemQuantity;
const removeCartItem = async (userId, productId) => {
    const cart = await cart_model_1.Cart.findOne({ userId });
    if (!cart) {
        throw new Error('Cart not found');
    }
    cart.items = cart.items.filter((i) => i.productId.toString() !== productId);
    await cart.save();
    return formatCartResponse(cart);
};
exports.removeCartItem = removeCartItem;
const clearUserCart = async (userId) => {
    const cart = await cart_model_1.Cart.findOneAndUpdate({ userId }, { $set: { items: [] } }, { new: true, upsert: true });
    return formatCartResponse(cart);
};
exports.clearUserCart = clearUserCart;
//# sourceMappingURL=cart.service.js.map