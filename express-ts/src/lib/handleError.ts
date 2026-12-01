import { type Response } from "express";
import AppError from "../errors/AppError.js";
import logger from "./logger.js";
import { ZodError } from "zod";


export function handleError(err: unknown, response: Response) : Response {
    if (err instanceof AppError) {

        // 5xx AppErrors are unexpected - log them
        if (err.statusCode >= 500) {
            logger.error({
                code: err.code,
                err
            }, "AppError 5xx - Unexpected");
        }
        return response.status(err.statusCode).json({
            success: false,
            status: err.statusCode,
            code: err.code,
            message: err.message,
            ...(err.meta != undefined ? { mta: err.meta } : {}),
        })
    }

    if (err instanceof ZodError) {
        return response.status(422).json({
            success: false,
            status: 422,
            code: "VALIDATION_FAILED",
            message: "Invalid input. Please check and try again.",
            meta: err.issues
        })
    }

    // Unhandled error
    logger.error({ err }, "Unhandled error");

    return response.status(500).json({
        success: false,
        status: 500,
        code: "INTERNAL_ERROR",
        message: "Something went wrong. Please try again."
    })
}