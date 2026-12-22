import { Request, Response } from 'express';
import { registerUser, loginUser, googleLoginUser } from './auth.service';
import { User } from '../user/user.model';

export const register = async (req: Request, res: Response) => {
  try {
    const user = await registerUser(req.body);
    return res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: user,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message || 'Registration failed',
    });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const result = await loginUser(email, password);
    return res.status(200).json({
      success: true,
      message: 'Login successful',
      data: result,
    });
  } catch (error: any) {
    return res.status(401).json({
      success: false,
      message: error.message || 'Login failed',
    });
  }
};

export const getMe = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.user?.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    return res.status(200).json({ success: true, data: user });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const googleLogin = async (req: Request, res: Response) => {
  try {
    const { name, email, photoURL } = req.body;
    if (!email || !name) {
      return res.status(400).json({
        success: false,
        message: 'Name and email are required',
      });
    }
    const result = await googleLoginUser({ name, email, photoURL });
    return res.status(200).json({
      success: true,
      message: 'Google login successful',
      data: result,
    });
  } catch (error: any) {
    return res.status(400).json({ success: false, message: error.message });
  }
};
