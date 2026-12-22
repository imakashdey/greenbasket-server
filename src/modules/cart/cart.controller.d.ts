import { Request, Response } from 'express';
export declare const getCart: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const addItem: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const updateItem: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const removeItem: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const clearCart: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=cart.controller.d.ts.map