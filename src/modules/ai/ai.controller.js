"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.chatWithAI = void 0;
const express_1 = require("express");
const ai_service_1 = require("./ai.service");
const chatWithAI = async (req, res) => {
    try {
        const { message } = req.body;
        if (!message || typeof message !== 'string') {
            return res.status(400).json({
                success: false,
                message: 'message field is required',
            });
        }
        const result = await (0, ai_service_1.askGreenBasketAI)(message.trim());
        return res.status(200).json({
            success: true,
            message: 'AI response generated successfully',
            data: result,
        });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.chatWithAI = chatWithAI;
//# sourceMappingURL=ai.controller.js.map