import { Schema, model, Document, Types } from 'mongoose';

export type OrderStatus =
  | 'Pending'
  | 'Confirm'
  | 'Processing'
  | 'Ready for Delivery'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled';

export type PaymentStatus = 'Paid' | 'Unpaid';
export type PaymentMethod = 'COD' | 'STRIPE' | 'SSLCOMMERZ';

export interface IOrderItem {
  productId: Types.ObjectId;
  name: string;
  imageUrl: string;
  unit: string;
  price: number;
  quantity: number;
}

export interface IOrder extends Document {
  orderNumber: string;
  customerId: Types.ObjectId;
  customerName: string;
  storeId: Types.ObjectId;
  storeName: string;
  items: IOrderItem[];
  deliveryInfo: {
    name: string;
    contactNumber: string;
    address: string;
  };
  subtotal: number;
  discount: number;
  deliveryCharge: number;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  transactionId?: string;
}

const orderSchema = new Schema<IOrder>(
  {
    orderNumber: { type: String, required: true, unique: true },
    customerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    customerName: { type: String, required: true },
    storeId: { type: Schema.Types.ObjectId, ref: 'Store', required: true },
    storeName: { type: String, required: true },
    items: [
      {
        productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
        name: { type: String, required: true },
        imageUrl: { type: String, required: true },
        unit: { type: String, required: true },
        price: { type: Number, required: true, min: 0 },
        quantity: { type: Number, required: true, min: 1 },
      },
    ],
    deliveryInfo: {
      name: { type: String, required: true },
      contactNumber: { type: String, required: true },
      address: { type: String, required: true },
    },
    subtotal: { type: Number, required: true, min: 0 },
    discount: { type: Number, default: 0, min: 0 },
    deliveryCharge: { type: Number, default: 0, min: 0 },
    totalAmount: { type: Number, required: true, min: 0 },
    paymentMethod: {
      type: String,
      enum: ['COD', 'STRIPE', 'SSLCOMMERZ'],
      default: 'COD',
    },
    paymentStatus: {
      type: String,
      enum: ['Paid', 'Unpaid'],
      default: 'Unpaid',
    },
    orderStatus: {
      type: String,
      enum: [
        'Pending',
        'Confirm',
        'Processing',
        'Ready for Delivery',
        'Out for Delivery',
        'Delivered',
        'Cancelled',
      ],
      default: 'Pending',
    },
    transactionId: { type: String, default: '' },
  },
  { timestamps: true }
);

export const Order = model<IOrder>('Order', orderSchema);
