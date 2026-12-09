import type { RequestHandler } from "express";
import { z } from "zod";

export function validateQuery(schema: z.ZodTypeAny, type: 'query' | 'body' = 'query'): RequestHandler {
  return (req, res, next) => {
    console.log("entra a validar");
    console.log(req.body)
    console.log(schema)
    const result = schema.safeParse(type == 'query' ? req.query : req.body);
    console.log(result);
    if (!result.success) {
      res.status(400).json({
        message: "Invalid query parameters",
        errors: result.error.flatten().fieldErrors,
      });
      console.error(
        result.error.issues.map(({ path, message }) => ({ path, message })),
      );
      return;
    }

    res.locals.validatedQuery = result.data;
    next();
  };
}
