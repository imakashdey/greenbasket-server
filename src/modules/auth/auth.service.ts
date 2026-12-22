import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User, UserRole } from '../user/user.model';
import { Store } from '../store/store.model';

interface RegisterInput {
  name: string;
  email: string;
  password: string;
  photoUrl?: string;
  role?: 'customer' | 'manager';
  storeName?: string;
  storeAddress?: string;
}

export const registerUser = async (data: RegisterInput) => {
  const { name, email, password, photoUrl, role = 'customer', storeName, storeAddress } = data;

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
  if (!passwordRegex.test(password)) {
    throw new Error('Password must be at least 6 characters and contain uppercase and lowercase letters');
  }

  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    throw new Error('User already exists with this email');
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const safeRole: UserRole = role === 'manager' ? 'manager' : 'customer';

  const user = await User.create({
    name,
    email: email.toLowerCase(),
    password: hashedPassword,
    photoUrl: photoUrl || '',
    role: safeRole,
  });

  if (safeRole === 'manager') {
    const store = await Store.create({
      name: storeName || `${name}'s Grocery Store`,
      address: storeAddress || 'Bangladesh',
      managerId: user._id,
    });
    user.storeId = store._id as any;
    await user.save();
  }

  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    photoUrl: user.photoUrl,
    role: user.role,
    isActive: user.isActive,
    storeId: user.storeId,
  };
};

export const loginUser = async (email: string, password: string) => {
  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user) {
    throw new Error('Invalid email or password');
  }

  if (!user.isActive) {
    throw new Error('Your account has been deactivated by admin');
  }

  const isPasswordMatch = await bcrypt.compare(password, user.password);
  if (!isPasswordMatch) {
    throw new Error('Invalid email or password');
  }

  const payload = {
    userId: user._id.toString(),
    email: user.email,
    role: user.role,
    storeId: user.storeId ? user.storeId.toString() : null,
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET as string, {
    expiresIn: '7d',
  });

  return {
    token,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      photoUrl: user.photoUrl,
      role: user.role,
      isActive: user.isActive,
      storeId: user.storeId,
    },
  };
};

export const googleLoginUser = async (payload: {
  name: string;
  email: string;
  photoURL?: string;
}) => {
  const normalizedEmail = payload.email.toLowerCase();
  let user = await User.findOne({ email: normalizedEmail });

  if (!user) {
    user = await User.create({
      name: payload.name,
      email: normalizedEmail,
      photoUrl: payload.photoURL || '',
      password: Math.random().toString(36).slice(-12) + 'Aa1!', // random secure placeholder
      role: 'customer',
      isActive: true,
    });
  } else if (!user.isActive) {
    throw new Error('Your account has been deactivated by admin');
  }

  const token = jwt.sign(
    {
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
      storeId: user.storeId ? user.storeId.toString() : undefined,
    },
    process.env.JWT_SECRET as string,
    { expiresIn: '7d' }
  );

  return {
    token,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      photoUrl: user.photoUrl,
      storeId: user.storeId,
    },
  };
};
