"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteProduct = exports.updateProduct = exports.createProduct = exports.getProductById = exports.getAllProducts = void 0;
const product_model_1 = require("./product.model");
const store_model_1 = require("../store/store.model");
const getAllProducts = async (query) => {
    const { search, category, storeId, discountedOnly } = query;
    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 12;
    const skip = (page - 1) * limit;
    const filter = {};
    if (search) {
        filter.$or = [
            { name: { $regex: search, $options: 'i' } },
            { category: { $regex: search, $options: 'i' } },
            { storeName: { $regex: search, $options: 'i' } },
        ];
    }
    if (category && category !== 'all') {
        filter.category = { $regex: `^${category}$`, $options: 'i' };
    }
    if (storeId) {
        filter.storeId = storeId;
    }
    if (discountedOnly === 'true') {
        filter.discountedPrice = { $ne: null, $gt: 0 };
    }
    const [products, total] = await Promise.all([
        product_model_1.Product.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
        product_model_1.Product.countDocuments(filter),
    ]);
    return {
        products,
        meta: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
        },
    };
};
exports.getAllProducts = getAllProducts;
const getProductById = async (id) => {
    const product = await product_model_1.Product.findById(id);
    if (!product) {
        throw new Error('Product not found');
    }
    return product;
};
exports.getProductById = getProductById;
const createProduct = async (data, managerStoreId) => {
    const store = await store_model_1.Store.findById(managerStoreId);
    if (!store) {
        throw new Error('Assigned store not found for this manager');
    }
    const product = await product_model_1.Product.create({
        ...data,
        storeId: store._id,
        storeName: store.name,
    });
    return product;
};
exports.createProduct = createProduct;
const updateProduct = async (productId, data, managerStoreId) => {
    const product = await product_model_1.Product.findById(productId);
    if (!product) {
        throw new Error('Product not found');
    }
    if (product.storeId.toString() !== managerStoreId) {
        throw new Error('Forbidden: You can only update products from your own store');
    }
    Object.assign(product, data);
    await product.save();
    return product;
};
exports.updateProduct = updateProduct;
const deleteProduct = async (productId, managerStoreId) => {
    const product = await product_model_1.Product.findById(productId);
    if (!product) {
        throw new Error('Product not found');
    }
    if (product.storeId.toString() !== managerStoreId) {
        throw new Error('Forbidden: You can only delete products from your own store');
    }
    await product.deleteOne();
    return product;
};
exports.deleteProduct = deleteProduct;
//# sourceMappingURL=product.service.js.map