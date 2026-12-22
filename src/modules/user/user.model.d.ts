import { Document, Types } from 'mongoose';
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
export declare const User: import("mongoose").Model<IUser, {}, {}, {}, Document<unknown, {}, IUser, {}, import("mongoose").DefaultSchemaOptions> & IUser & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IUser & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>;
//# sourceMappingURL=user.model.d.ts.map