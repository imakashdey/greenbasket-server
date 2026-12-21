import { Request, Response } from 'express';
import { askGreenBasketAI } from './ai.service';

export const chatWithAI = async (req: Request, res: Response) => {
  try {
    const { message } = req.body;
    if (!message || typeof message !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'message field is required',
      });
    }

    const result = await askGreenBasketAI(message.trim());

    return res.status(200).json({
      success: true,
      message: 'AI response generated successfully',
      data: result,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
