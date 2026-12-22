"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTransactions = exports.changeUserRole = exports.getUsers = exports.dashboardStats = void 0;
const express_1 = require("express");
const adminService = __importStar(require("./admin.service"));
const dashboardStats = async (req, res) => {
    try {
        const data = await adminService.getDashboardStats();
        return res.status(200).json({
            success: true,
            message: 'Dashboard stats retrieved successfully',
            data,
        });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.dashboardStats = dashboardStats;
const getUsers = async (req, res) => {
    try {
        const users = await adminService.getAllUsers();
        return res.status(200).json({ success: true, data: users });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.getUsers = getUsers;
const changeUserRole = async (req, res) => {
    try {
        const { role } = req.body;
        if (!['customer', 'manager', 'admin'].includes(role)) {
            return res.status(400).json({
                success: false,
                message: 'Role must be customer, manager, or admin',
            });
        }
        const user = await adminService.updateUserRole(req.params.id, role);
        return res.status(200).json({
            success: true,
            message: 'User role updated successfully',
            data: user,
        });
    }
    catch (error) {
        return res.status(400).json({ success: false, message: error.message });
    }
};
exports.changeUserRole = changeUserRole;
const getTransactions = async (req, res) => {
    try {
        const status = req.query.status;
        const transactions = await adminService.getAllTransactions(status);
        return res.status(200).json({ success: true, data: transactions });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.getTransactions = getTransactions;
//# sourceMappingURL=admin.controller.js.map