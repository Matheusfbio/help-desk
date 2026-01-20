import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import type { Role } from "../roles/roles";
import "../types/express";

export function authenticate(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.sendStatus(401);

  const [, token] = authHeader.split(" ");
  if (!token) return res.sendStatus(401);

  try {
    const secret = process.env.JWT_SECRET || "default-secret";
    const payload = jwt.verify(token, secret) as unknown as {
      id: string;
      role: Role;
    };
    req.user = payload;
    next();
  } catch {
    return res.sendStatus(401);
  }
}
