import { Request, Response } from 'express';
import * as paymentService from './payment.service';

export const initPayment = async (req: Request, res: Response) => {
  try {
    const { orderId } = req.body;
    if (!orderId) {
      return res.status(400).json({ success: false, message: 'orderId is required' });
    }

    const result = await paymentService.createStripeCheckoutSession(
      orderId,
      req.user!.userId
    );

    return res.status(200).json({
      success: true,
      message: 'Stripe checkout session created',
      data: result,
    });
  } catch (error: any) {
    const status = error.message.startsWith('Forbidden') ? 403 : 400;
    return res.status(status).json({ success: false, message: error.message });
  }
};

export const confirmPayment = async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.body;
    if (!sessionId) {
      return res.status(400).json({ success: false, message: 'sessionId is required' });
    }

    const order = await paymentService.verifyStripePayment(sessionId);

    return res.status(200).json({
      success: true,
      message: 'Payment verified and order confirmed',
      data: order,
    });
  } catch (error: any) {
    return res.status(400).json({ success: false, message: error.message });
  }
};
