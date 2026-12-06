import type { RequestHandler } from "express";
import { z } from "zod";

export function validateQuery(schema: z.ZodTypeAny): RequestHandler {
  return (req, res, next) => {
    const result = schema.safeParse(req.query);

    if (!result.success) {
      res.status(400).json({
        message: "Invalid query parameters",
        errors: result.error.flatten().fieldErrors,
      });
      return;
    }

    res.locals.validatedQuery = result.data;
    next();
  };
}