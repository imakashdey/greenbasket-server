"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Store = void 0;
const mongoose_1 = require("mongoose");
const storeSchema = new mongoose_1.Schema({
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    address: { type: String, required: true, trim: true },
    managerId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User', required: true },
    isActive: { type: Boolean, default: true },
}, { timestamps: true });
exports.Store = (0, mongoose_1.model)('Store', storeSchema);
//# sourceMappingURL=store.model.js.map