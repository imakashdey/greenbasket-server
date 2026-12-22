import { OrderStatus } from './order.model';
interface DeliveryInfo {
    name: string;
    contactNumber: string;
    address: string;
}
export declare const placeOrderFromCart: (customerId: string, deliveryInfo: DeliveryInfo, paymentMethod?: "COD" | "STRIPE" | "SSLCOMMERZ") => Promise<(import("mongoose").Document<unknown, {}, import("./order.model").IOrder, {}, import("mongoose").DefaultSchemaOptions> & import("./order.model").IOrder & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
})[]>;
export declare const getCustomerOrders: (customerId: string) => Promise<(import("mongoose").Document<unknown, {}, import("./order.model").IOrder, {}, import("mongoose").DefaultSchemaOptions> & import("./order.model").IOrder & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
})[]>;
export declare const cancelCustomerOrder: (orderId: string, customerId: string) => Promise<import("mongoose").Document<unknown, {}, import("./order.model").IOrder, {}, import("mongoose").DefaultSchemaOptions> & import("./order.model").IOrder & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}>;
export declare const getManagerOrders: (storeId: string) => Promise<(import("mongoose").Document<unknown, {}, import("./order.model").IOrder, {}, import("mongoose").DefaultSchemaOptions> & import("./order.model").IOrder & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
})[]>;
export declare const updateOrderStatusByManager: (orderId: string, storeId: string, orderStatus: OrderStatus) => Promise<import("mongoose").Document<unknown, {}, import("./order.model").IOrder, {}, import("mongoose").DefaultSchemaOptions> & import("./order.model").IOrder & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}>;
export {};
//# sourceMappingURL=order.service.d.ts.map