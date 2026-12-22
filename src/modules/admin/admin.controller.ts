import { Request, Response } from 'express';
import * as adminService from './admin.service';

export const dashboardStats = async (req: Request, res: Response) => {
  try {
    const data = await adminService.getDashboardStats();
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
    const users = await adminService.getAllUsers();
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
    }const user = await adminService.updateUserRole(req.params.id as string, role);

    return res.status(200).json({
      success: true,
      message: 'User role updated successfully',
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
