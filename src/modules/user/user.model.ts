import { Schema, model, Document, Types } from 'mongoose';

export type UserRole = 'admin' | 'manager' | 'customer';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  photoUrl?: string;
  role: UserRole;
  isActive: boolean;
  storeId?: Types.ObjectId;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    photoUrl: { type: String, default: '' },
    role: {
      type: String,
      enum: ['admin', 'manager', 'customer'],
      default: 'customer',
    },
    isActive: { type: Boolean, default: true },
    storeId: { type: Schema.Types.ObjectId, ref: 'Store', default: null },
  },
  { timestamps: true }
);

export const User = model<IUser>('User', userSchema);
