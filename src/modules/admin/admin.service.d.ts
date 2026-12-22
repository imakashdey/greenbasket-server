import { UserRole } from '../user/user.model';
export declare const getDashboardStats: () => Promise<{
    totalRevenue: any;
    paidOrders: any;
    totalOrders: any;
    totalUsers: any;
    totalProducts: number;
    orderStatusBreakdown: any[];
    userRoleBreakdown: any[];
    lowStockProducts: (import("mongoose").Document<unknown, {}, import("../product/product.model").IProduct, {}, import("mongoose").DefaultSchemaOptions> & import("../product/product.model").IProduct & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[];
}>;
export declare const getAllUsers: () => Promise<(import("mongoose").Document<unknown, {}, import("../user/user.model").IUser, {}, import("mongoose").DefaultSchemaOptions> & import("../user/user.model").IUser & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
})[]>;
export declare const updateUserRole: (userId: string, role: UserRole) => Promise<import("mongoose").Document<unknown, {}, import("../user/user.model").IUser, {}, import("mongoose").DefaultSchemaOptions> & import("../user/user.model").IUser & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}>;
export declare const getAllTransactions: (status?: string) => Promise<(import("mongoose").Document<unknown, {}, import("../order/transaction.model").ITransaction, {}, import("mongoose").DefaultSchemaOptions> & import("../order/transaction.model").ITransaction & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
})[]>;
//# sourceMappingURL=admin.service.d.ts.map