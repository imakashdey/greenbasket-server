import { Document, Types } from 'mongoose';
export interface IProduct extends Document {
    name: string;
    description: string;
    category: string;
    unit: string;
    price: number;
    discountedPrice?: number;
    stock: number;
    imageUrl: string;
    storeId: Types.ObjectId;
    storeName: string;
}
export declare const Product: import("mongoose").Model<IProduct, {}, {}, {}, Document<unknown, {}, IProduct, {}, import("mongoose").DefaultSchemaOptions> & IProduct & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IProduct & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>;
//# sourceMappingURL=product.model.d.ts.map