"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paymentRoutes = void 0;
const express_1 = require("express");
const payment_controller_1 = require("./payment.controller");
const auth_middleware_1 = require("../../middlewares/auth.middleware");
const router = (0, express_1.Router)();
router.use(auth_middleware_1.verifyAuth);
router.post('/create-checkout-session', payment_controller_1.initPayment);
router.post('/verify', payment_controller_1.confirmPayment);
exports.paymentRoutes = router;
//# sourceMappingURL=payment.route.js.map