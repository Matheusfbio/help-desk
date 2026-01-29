import Send from "../utils/response.utils";
import { NextFunction, Request, Response } from "express";
import { ZodError, ZodSchema } from "zod";

class ValidationMiddleware {
  static validateBody(schema: ZodSchema) {
    return (req: Request, res: Response, next: NextFunction) => {
      try {
        // Check if body exists
        if (!req.body) {
          return Send.badRequest(res, null, "Request body is required");
        }
        
        schema.parse(req.body);
        next();
      } catch (error) {
        console.log("Validation error:", error); // Debug log
        
        if (error instanceof ZodError) {
          // Format errors like { email: ['error1', 'error2'], password: ['error1'] }
          const formattedErrors: Record<string, string[]> = {};

          error.errors?.forEach((err) => {
            const field = err.path.join("."); // Get the field name
            if (!formattedErrors[field]) {
              formattedErrors[field] = [];
            }
            formattedErrors[field].push(err.message); // Add validation message
          });

          console.log("Formatted errors:", formattedErrors); // Debug log
          return Send.validationErrors(res, formattedErrors);
        }

        // If it's another type of error, send a generic error response
        return Send.error(res, null, "Invalid request data");
      }
    };
  }
}

export default ValidationMiddleware;
