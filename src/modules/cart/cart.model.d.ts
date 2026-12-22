import { Document, Types } from 'mongoose';
export interface ICartItem {
    productId: Types.ObjectId;
    name: string;
    imageUrl: string;
    storeId: Types.ObjectId;
    storeName: string;
    unit: string;
    price: number;
    quantity: number;
}
export interface ICart extends Document {
    userId: Types.ObjectId;
    items: ICartItem[];
}
export declare const Cart: import("mongoose").Model<ICart, {}, {}, {}, Document<unknown, {}, ICart, {}, import("mongoose").DefaultSchemaOptions> & ICart & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, ICart & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>;
//# sourceMappingURL=cart.model.d.ts.map