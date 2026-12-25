import z, { ZodError } from "zod";
import { AppError } from "../error/AppError.js"

export function errorHandler(err, req, res, next) {
    if (res.headersSent) {
        return next(err);
    }

    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message
        });
    }

    if (err instanceof ZodError){
        const {fieldErrors, formErrors} = z.flattenError(err)

        return res.status(400).json({
            success: false,
            message: "Validation Failed",
            errors: fieldErrors,
            formErrors
        });
    }

    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON body"
        });
    }

    console.error(err);

    return res.status(500).json({
        success: false,
        message: "Internal server error"
    });
}