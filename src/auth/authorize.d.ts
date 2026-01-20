import { Request, Response, NextFunction } from "express";
import type { Role } from "../roles/roles";
import "../types/express";
export declare function authorize(allowedRoles: Role[]): (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
//# sourceMappingURL=authorize.d.ts.map