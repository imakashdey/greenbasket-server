"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.orderRoutes = void 0;
const express_1 = require("express");
const order_controller_1 = require("./order.controller");
const auth_middleware_1 = require("../../middlewares/auth.middleware");
const router = (0, express_1.Router)();
router.use(auth_middleware_1.verifyAuth);
// Customer routes
router.post('/', order_controller_1.createOrder);
router.get('/my-orders', order_controller_1.getMyOrders);
router.patch('/:id/cancel', order_controller_1.cancelOrder);
// Store Manager routes
router.get('/store-orders', (0, auth_middleware_1.authorizeRoles)('manager'), order_controller_1.getStoreOrders);
router.patch('/:id/status', (0, auth_middleware_1.authorizeRoles)('manager'), order_controller_1.updateOrderStatus);
exports.orderRoutes = router;
//# sourceMappingURL=order.route.js.map