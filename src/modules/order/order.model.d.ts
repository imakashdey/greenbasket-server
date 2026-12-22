import { Document, Types } from 'mongoose';
export type OrderStatus = 'Pending' | 'Confirm' | 'Processing' | 'Ready for Delivery' | 'Out for Delivery' | 'Delivered' | 'Cancelled';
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
export declare const Order: import("mongoose").Model<IOrder, {}, {}, {}, Document<unknown, {}, IOrder, {}, import("mongoose").DefaultSchemaOptions> & IOrder & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IOrder & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>;
//# sourceMappingURL=order.model.d.ts.map