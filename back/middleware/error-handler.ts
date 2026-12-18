import type { ErrorRequestHandler } from "express";
import { AppError } from "@/shared/errors";
import { failure } from "@/shared/response";

export const errorHandler: ErrorRequestHandler = (
  err: unknown,
  req,
  res,
  next
) => {
  if (res.headersSent) {
    return next(err);
  }

  if (err instanceof AppError) {
    res.status(err.statusCode).json(
      failure(err.message, err.errors)
    );
    return;
  }

  console.error("Unexpected error:", err);

  res.status(500).json(
    failure("Error interno del servidor")
  );
};