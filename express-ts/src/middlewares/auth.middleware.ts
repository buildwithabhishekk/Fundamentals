import type { NextFunction, Request, Response } from "express";
import { ERR } from "../errors/index.js";
import { verifyToken } from "../lib/jwt.js";

export function authGuard(req: Request, res: Response, next: NextFunction) {
    try {
        const accessToken: string | undefined = req.cookies?.accessToken;
        if (!accessToken) throw ERR.UNAUTHENTICATED;

        const payload = verifyToken(accessToken);
        req.userId = payload.userId;
        req.role = payload.role;

        next();
    } catch (err) {
        next(err);
    }
}