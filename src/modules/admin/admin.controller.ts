import { Request, Response } from 'express';
import * as adminService from './admin.service';

export const getStats = async (req: Request, res: Response) => {
  try {
    const data = await adminService.getAdminStats();
    return res.status(200).json({
      success: true,
      message: 'Dashboard stats retrieved successfully',
      data,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getUsers = async (req: Request, res: Response) => {
  try {
    const role = req.query.role as string | undefined;
    const users = await adminService.getAllUsers(role);
    return res.status(200).json({ success: true, data: users });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const changeUserRole = async (req: Request, res: Response) => {
  try {
    const { role } = req.body;
    if (!['customer', 'manager', 'admin'].includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Role must be customer, manager, or admin',
      });
    }
    const user = await adminService.updateUserRole(req.params.id as string, role);
    return res.status(200).json({
      success: true,
      message: 'User role updated successfully',
      data: user,
    });
  } catch (error: any) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

export const toggleUserStatus = async (req: Request, res: Response) => {
  try {
    const { isActive } = req.body;
    if (typeof isActive !== 'boolean') {
      return res.status(400).json({
        success: false,
        message: 'isActive boolean field is required',
      });
    }
    const user = await adminService.updateUserStatus(req.params.id as string, isActive);
    return res.status(200).json({
      success: true,
      message: `Account ${isActive ? 'activated' : 'deactivated'} successfully`,
      data: user,
    });
  } catch (error: any) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

export const getTransactions = async (req: Request, res: Response) => {
  try {
    const status = req.query.status as string | undefined;
    const transactions = await adminService.getAllTransactions(status);
    return res.status(200).json({ success: true, data: transactions });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getManagerDashboardStats = async (req: Request, res: Response) => {
  try {
    const storeId = req.user?.storeId;
    if (!storeId) {
      return res.status(400).json({ success: false, message: 'No store assigned' });
    }
    const data = await adminService.getManagerOverview(storeId);
    return res.status(200).json({ success: true, data });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getCustomerDashboardStats = async (req: Request, res: Response) => {
  try {
    const data = await adminService.getCustomerOverview(req.user!.userId);
    return res.status(200).json({ success: true, data });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
