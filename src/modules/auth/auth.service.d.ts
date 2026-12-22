import { UserRole } from '../user/user.model';
interface RegisterInput {
    name: string;
    email: string;
    password: string;
    photoUrl?: string;
    role?: 'customer' | 'manager';
    storeName?: string;
    storeAddress?: string;
}
export declare const registerUser: (data: RegisterInput) => Promise<{
    _id: import("mongoose").Types.ObjectId;
    name: string;
    email: string;
    photoUrl: string | undefined;
    role: UserRole;
    isActive: boolean;
    storeId: import("mongoose").Types.ObjectId | undefined;
}>;
export declare const loginUser: (email: string, password: string) => Promise<{
    token: string;
    user: {
        _id: import("mongoose").Types.ObjectId;
        name: string;
        email: string;
        photoUrl: string | undefined;
        role: UserRole;
        isActive: true;
        storeId: import("mongoose").Types.ObjectId | undefined;
    };
}>;
export {};
//# sourceMappingURL=auth.service.d.ts.map