"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = exports.registerUser = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const user_model_1 = require("../user/user.model");
const store_model_1 = require("../store/store.model");
const registerUser = async (data) => {
    const { name, email, password, photoUrl, role = 'customer', storeName, storeAddress } = data;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
    if (!passwordRegex.test(password)) {
        throw new Error('Password must be at least 6 characters and contain uppercase and lowercase letters');
    }
    const existingUser = await user_model_1.User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
        throw new Error('User already exists with this email');
    }
    const hashedPassword = await bcryptjs_1.default.hash(password, 10);
    const safeRole = role === 'manager' ? 'manager' : 'customer';
    const user = await user_model_1.User.create({
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
        photoUrl: photoUrl || '',
        role: safeRole,
    });
    if (safeRole === 'manager') {
        const store = await store_model_1.Store.create({
            name: storeName || `${name}'s Grocery Store`,
            address: storeAddress || 'Bangladesh',
            managerId: user._id,
        });
        user.storeId = store._id;
        await user.save();
    }
    return {
        _id: user._id,
        name: user.name,
        email: user.email,
        photoUrl: user.photoUrl,
        role: user.role,
        isActive: user.isActive,
        storeId: user.storeId,
    };
};
exports.registerUser = registerUser;
const loginUser = async (email, password) => {
    const user = await user_model_1.User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user) {
        throw new Error('Invalid email or password');
    }
    if (!user.isActive) {
        throw new Error('Your account has been deactivated by admin');
    }
    const isPasswordMatch = await bcryptjs_1.default.compare(password, user.password);
    if (!isPasswordMatch) {
        throw new Error('Invalid email or password');
    }
    const payload = {
        userId: user._id.toString(),
        email: user.email,
        role: user.role,
        storeId: user.storeId ? user.storeId.toString() : null,
    };
    const token = jsonwebtoken_1.default.sign(payload, process.env.JWT_SECRET, {
        expiresIn: '7d',
    });
    return {
        token,
        user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            photoUrl: user.photoUrl,
            role: user.role,
            isActive: user.isActive,
            storeId: user.storeId,
        },
    };
};
exports.loginUser = loginUser;
//# sourceMappingURL=auth.service.js.map