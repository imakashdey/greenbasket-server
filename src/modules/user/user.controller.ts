import { Request, Response } from 'express';
import { User } from './user.model';

export const getMyProfile = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.user!.userId).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    return res.status(200).json({ success: true, data: user });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateMyProfile = async (req: Request, res: Response) => {
  try {
    const { name, photoURL, photoUrl } = req.body;
    const nextPhoto = photoUrl !== undefined ? photoUrl : photoURL;
    const updateData: Record<string, any> = {};
    if (name) updateData.name = name;
    if (nextPhoto !== undefined) updateData.photoUrl = nextPhoto;

    const user = await User.findByIdAndUpdate(
      req.user!.userId,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: user,
    });
  } catch (error: any) {
    return res.status(400).json({ success: false, message: error.message });
  }
};
