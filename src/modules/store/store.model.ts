import { Schema, model, Document, Types } from 'mongoose';

export interface IStore extends Document {
  name: string;
  description?: string;
  address: string;
  managerId: Types.ObjectId;
  isActive: boolean;
}

const storeSchema = new Schema<IStore>(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    address: { type: String, required: true, trim: true },
    managerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Store = model<IStore>('Store', storeSchema);
