"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.aiRoutes = void 0;
const express_1 = require("express");
const ai_controller_1 = require("./ai.controller");
const router = (0, express_1.Router)();
router.post('/chat', ai_controller_1.chatWithAI);
exports.aiRoutes = router;
//# sourceMappingURL=ai.route.js.map