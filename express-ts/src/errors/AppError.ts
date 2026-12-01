type statusType = "fail" | "error";

class AppError extends Error {
    public readonly code: string;
    public readonly statusCode: number;
    public readonly meta?: unknown;
    status: statusType;
    isOperational: true;

    constructor(
        code: string,
        message: string,
        statusCode: number = 500,
        meta?: unknown,
    ) {
        super(message);

        this.code = code;
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith("4") ? "fail" : "error";
        this.meta = meta;

        // Operation errors are expected (bad input, not found, etc.)
        // Programmer error (bugs) which are unexpected
        this.isOperational = true;

        // Capture stack trace, excluding constructor call from it
        Error.captureStackTrace(this, this.constructor);

        // it explicitly sets the object's prototype so the custom error retains the expected AppError → Error inheritance relationship,
        // which can matter for instanceof and inherited behavior.
        Object.setPrototypeOf(this, AppError.prototype);
    }
}

export default AppError;
