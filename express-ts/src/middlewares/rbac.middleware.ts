import type { NextFunction, Request, Response } from "express";
import { ERR } from "../errors/index.js";

export function isAdmin(req: Request, _res: Response, next: NextFunction) {
  try {
    const role = req.role;
    if (!role || role !== "admin") throw ERR.FORBIDDEN;
    next();
  } catch (err) {
    next(err);
  }
}
