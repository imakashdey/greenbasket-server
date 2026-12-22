import { Request, Response } from 'express';
export declare const getProducts: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getSingleProduct: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getMyStoreProducts: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const addProduct: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const editProduct: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const removeProduct: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=product.controller.d.ts.map