import { Document, Types } from 'mongoose';
export interface IStore extends Document {
    name: string;
    description?: string;
    address: string;
    managerId: Types.ObjectId;
    isActive: boolean;
}
export declare const Store: import("mongoose").Model<IStore, {}, {}, {}, Document<unknown, {}, IStore, {}, import("mongoose").DefaultSchemaOptions> & IStore & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IStore & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>;
//# sourceMappingURL=store.model.d.ts.map