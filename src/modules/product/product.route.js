"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productRoutes = void 0;
const express_1 = require("express");
const product_controller_1 = require("./product.controller");
const auth_middleware_1 = require("../../middlewares/auth.middleware");
const router = (0, express_1.Router)();
router.get('/', product_controller_1.getProducts);
router.get('/my-store', auth_middleware_1.verifyAuth, (0, auth_middleware_1.authorizeRoles)('manager'), product_controller_1.getMyStoreProducts);
router.get('/:id', product_controller_1.getSingleProduct);
router.post('/', auth_middleware_1.verifyAuth, (0, auth_middleware_1.authorizeRoles)('manager'), product_controller_1.addProduct);
router.patch('/:id', auth_middleware_1.verifyAuth, (0, auth_middleware_1.authorizeRoles)('manager'), product_controller_1.editProduct);
router.delete('/:id', auth_middleware_1.verifyAuth, (0, auth_middleware_1.authorizeRoles)('manager'), product_controller_1.removeProduct);
exports.productRoutes = router;
//# sourceMappingURL=product.route.js.map