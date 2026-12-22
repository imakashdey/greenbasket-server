"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminRoutes = void 0;
const express_1 = require("express");
const admin_controller_1 = require("./admin.controller");
const auth_middleware_1 = require("../../middlewares/auth.middleware");
const router = (0, express_1.Router)();
router.use(auth_middleware_1.verifyAuth, (0, auth_middleware_1.authorizeRoles)('admin'));
router.get('/stats', admin_controller_1.dashboardStats);
router.get('/users', admin_controller_1.getUsers);
router.patch('/users/:id/role', admin_controller_1.changeUserRole);
router.get('/transactions', admin_controller_1.getTransactions);
exports.adminRoutes = router;
//# sourceMappingURL=admin.route.js.map