import type { NextFunction, RequestHandler, Request, Response } from "express";

export const logger: RequestHandler = (
    req: Request,
    _res: Response,
    next: NextFunction,
) => {
    console.log(`Method: ${req.method} \nURL: ${req.originalUrl} \nRequest Id: ${req.id}`);
    next();
};