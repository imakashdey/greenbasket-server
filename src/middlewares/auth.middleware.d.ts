import { Request, Response, NextFunction } from 'express';
import { UserRole } from '../modules/user/user.model';
export interface AuthUserPayload {
    userId: string;
    email: string;
    role: UserRole;
    storeId?: string | null;
}
declare global {
    namespace Express {
        interface Request {
            user?: AuthUserPayload;
        }
    }
}
export declare const verifyAuth: (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
export declare const authorizeRoles: (...allowedRoles: UserRole[]) => (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
//# sourceMappingURL=auth.middleware.d.ts.map