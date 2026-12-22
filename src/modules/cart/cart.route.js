"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cartRoutes = void 0;
const express_1 = require("express");
const cart_controller_1 = require("./cart.controller");
const auth_middleware_1 = require("../../middlewares/auth.middleware");
const router = (0, express_1.Router)();
// সব কার্ট রাউটেই লগইন থাকা বাধ্যতামূলক
router.use(auth_middleware_1.verifyAuth);
router.get('/', cart_controller_1.getCart);
router.post('/add', cart_controller_1.addItem);
router.patch('/:productId', cart_controller_1.updateItem);
router.delete('/clear', cart_controller_1.clearCart); // /:productId এর আগে রাখতে হবে
router.delete('/:productId', cart_controller_1.removeItem);
exports.cartRoutes = router;
//# sourceMappingURL=cart.route.js.map