"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const mongoose_1 = require("mongoose");
const userSchema = new mongoose_1.Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    photoUrl: { type: String, default: '' },
    role: {
        type: String,
        enum: ['admin', 'manager', 'customer'],
        default: 'customer',
    },
    isActive: { type: Boolean, default: true },
    storeId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Store', default: null },
}, { timestamps: true });
exports.User = (0, mongoose_1.model)('User', userSchema);
//# sourceMappingURL=user.model.js.map