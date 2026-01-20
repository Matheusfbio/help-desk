import { Request, Response, NextFunction } from "express";
import type { Role } from "../roles/roles";
import "../types/express";

export function authorize(allowedRoles: Role[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const { role } = req.user as { role: Role };

    if (!allowedRoles.includes(role)) {
      return res.status(403).json({ message: "Access denied" });
    }

    next();
  };
}
