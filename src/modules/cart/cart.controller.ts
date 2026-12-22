import { Request, Response } from 'express';
import * as cartService from './cart.service';

export const getCart = async (req: Request, res: Response) => {
  try {
    const data = await cartService.getUserCart(req.user!.userId);
    return res.status(200).json({ success: true, data });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const addItem = async (req: Request, res: Response) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const data = await cartService.addToCart(req.user!.userId, productId, Number(quantity));
    return res.status(200).json({
      success: true,
      message: 'Product added to cart',
      data,
    });
  } catch (error: any) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

export const updateItem = async (req: Request, res: Response) => {
  try {
    const { productId } = req.params;
    const { quantity } = req.body;
    const data = await cartService.updateCartItemQuantity(
      req.user!.userId,
      productId as string,
      Number(quantity)
    );
    return res.status(200).json({
      success: true,
      message: 'Cart quantity updated',
      data,
    });
  } catch (error: any) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

export const removeItem = async (req: Request, res: Response) => {
  try {
    const { productId } = req.params;
    const data = await cartService.removeCartItem(req.user!.userId, productId as string);
    return res.status(200).json({
      success: true,
      message: 'Product removed from cart',
      data,
    });
  } catch (error: any) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

export const clearCart = async (req: Request, res: Response) => {
  try {
    const data = await cartService.clearUserCart(req.user!.userId);
    return res.status(200).json({
      success: true,
      message: 'Cart cleared',
      data,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
