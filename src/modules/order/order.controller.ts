import { Request, Response } from 'express';
import * as orderService from './order.service';

export const createOrder = async (req: Request, res: Response) => {
  try {
    const { deliveryInfo, paymentMethod = 'COD' } = req.body;
    if (!deliveryInfo?.name || !deliveryInfo?.contactNumber || !deliveryInfo?.address) {
      return res.status(400).json({
        success: false,
        message: 'Delivery name, contact number, and address are required',
      });
    }

    const orders = await orderService.placeOrderFromCart(
      req.user!.userId,
      deliveryInfo,
      paymentMethod
    );

    return res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      data: orders,
    });
  } catch (error: any) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

export const getMyOrders = async (req: Request, res: Response) => {
  try {
    const orders = await orderService.getCustomerOrders(req.user!.userId);
    return res.status(200).json({ success: true, data: orders });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const cancelOrder = async (req: Request, res: Response) => {
  try {
    const order = await orderService.cancelCustomerOrder(
      req.params.id as string,
      req.user!.userId
    );
    return res.status(200).json({
      success: true,
      message: 'Order cancelled successfully',
      data: order,
    });
  } catch (error: any) {
    const status = error.message.startsWith('Forbidden') ? 403 : 400;
    return res.status(status).json({ success: false, message: error.message });
  }
};

export const getStoreOrders = async (req: Request, res: Response) => {
  try {
    const storeId = req.user?.storeId;
    if (!storeId) {
      return res.status(400).json({ success: false, message: 'No store assigned' });
    }
    const orders = await orderService.getManagerOrders(storeId);
    return res.status(200).json({ success: true, data: orders });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateOrderStatus = async (req: Request, res: Response) => {
  try {
    const storeId = req.user?.storeId;
    if (!storeId) {
      return res.status(400).json({ success: false, message: 'No store assigned' });
    }
    const { orderStatus } = req.body;
    const order = await orderService.updateOrderStatusByManager(
      req.params.id as string,
      storeId,
      orderStatus
    );
    return res.status(200).json({
      success: true,
      message: 'Order status updated successfully',
      data: order,
    });
  } catch (error: any) {
    const status = error.message.startsWith('Forbidden') ? 403 : 400;
    return res.status(status).json({ success: false, message: error.message });
  }
};
