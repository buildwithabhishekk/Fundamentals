import AppError from "./AppError.js";

export const ERR = {
    // Auth ──────────────────────────────────────────────────────────────

    // 401 - Invalid email or Password
    INVALID_CREDENTIALS: new AppError(
        "INVALID_CREDENTIALS",
        "Invalid email or password",
        401
    ),

    // 401 - Unauthenticated
    UNAUTHENTICATED: new AppError(
        "UNAUTHENTICATED",
        "Unauthenticated Request",
        401
    ),

    // 403 - Forbidden
    FORBIDDEN: new AppError(
        "FORBIDDEN",
        "Unauthorized Request",
        403
    ),


    // Validation Error ──────────────────────────────────────────────────────────────
    VALIDATION_FAILED: new AppError(
        "VALIDATION_FAILED",
        "Invalid input. Please check and retry.",
        422
    ),

    // Token Missing ──────────────────────────────────────────────────────────────
    TOKEN_MISSING: new AppError(
        "TOKEN_MISSING",
        "Token missing. Please check and retry.",
        401
    ),

    // Not Found ──────────────────────────────────────────────────────────────
    NOT_FOUND: (resource: string) =>
        new AppError("NOT_FOUND", `${resource} not found.`, 404),
}