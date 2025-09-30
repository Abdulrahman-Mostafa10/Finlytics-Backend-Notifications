import {Request, Response, NextFunction} from "express";

export type Validator<T> = (data: any) => T | Promise<T>;

interface ValidationOptions {
  source?: "body" | "query" | "params";
}

/**
 * Creates a validation middleware using the given validator
 * Works with both sync and async validators
 *
 * @param validator - Function that validates input and either returns typed data or throws an error
 * @param options - Allows selecting which request source to validate
 * @returns Express middleware
 */
export const CreateValidationMiddleware = <T>(
  validator: Validator<T>,
  options: ValidationOptions = {source: "body"}
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const source = options.source ?? "body";
      validator(req[source]);

      next();
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message || "Validation error",
      });
    }
  };
};
