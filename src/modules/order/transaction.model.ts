import { Schema, model, Document, Types } from 'mongoose';

export type TransactionStatus = 'Paid' | 'Unpaid' | 'Failed' | 'Cancelled';

export interface ITransaction extends Document {
  transactionId: string;
  orderId: Types.ObjectId;
  orderNumber: string;
  customerId: Types.ObjectId;
  customerName: string;
  amount: number;
  status: TransactionStatus;
  paidAt?: Date;
}

const transactionSchema = new Schema<ITransaction>(
  {
    transactionId: { type: String, required: true, unique: true },
    orderId: { type: Schema.Types.ObjectId, ref: 'Order', required: true },
    orderNumber: { type: String, required: true },
    customerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    customerName: { type: String, required: true },
    amount: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ['Paid', 'Unpaid', 'Failed', 'Cancelled'],
      default: 'Unpaid',
    },
    paidAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export const Transaction = model<ITransaction>('Transaction', transactionSchema);
