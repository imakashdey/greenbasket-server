export declare const createStripeCheckoutSession: (orderId: string, customerId: string) => Promise<{
    checkoutUrl: string | null;
    sessionId: string;
}>;
export declare const verifyStripePayment: (sessionId: string) => Promise<import("mongoose").Document<unknown, {}, import("../order/order.model").IOrder, {}, import("mongoose").DefaultSchemaOptions> & import("../order/order.model").IOrder & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}>;
//# sourceMappingURL=payment.service.d.ts.map