export declare const getUserCart: (userId: string) => Promise<{
    items: any;
    totalQuantity: any;
    totalPrice: any;
}>;
export declare const addToCart: (userId: string, productId: string, quantity?: number) => Promise<{
    items: any;
    totalQuantity: any;
    totalPrice: any;
}>;
export declare const updateCartItemQuantity: (userId: string, productId: string, quantity: number) => Promise<{
    items: any;
    totalQuantity: any;
    totalPrice: any;
}>;
export declare const removeCartItem: (userId: string, productId: string) => Promise<{
    items: any;
    totalQuantity: any;
    totalPrice: any;
}>;
export declare const clearUserCart: (userId: string) => Promise<{
    items: any;
    totalQuantity: any;
    totalPrice: any;
}>;
//# sourceMappingURL=cart.service.d.ts.map