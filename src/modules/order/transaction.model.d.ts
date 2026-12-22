import { Document, Types } from 'mongoose';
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
export declare const Transaction: import("mongoose").Model<ITransaction, {}, {}, {}, Document<unknown, {}, ITransaction, {}, import("mongoose").DefaultSchemaOptions> & ITransaction & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, ITransaction & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>;
//# sourceMappingURL=transaction.model.d.ts.map