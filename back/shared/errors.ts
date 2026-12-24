import type { FieldErrors } from "@el-arca/shared/types/api";

export class AppError extends Error {
  readonly statusCode: number;
  readonly errors?: FieldErrors;

  constructor(
    message: string,
    statusCode: number,
    errors?: FieldErrors
  ) {
    super(message);

    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

export class ConflictError extends AppError {
  constructor(message: string, errors?: FieldErrors) {
    super(message, 409, errors);
  }
}

export class NotFoundError extends AppError {
  constructor(message: string) {
    super(message, 404);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = "No autenticado") {
    super(message, 401);
  }
}

export class ForbiddenError extends AppError {
  constructor(message = "Acceso denegado") {
    super(message, 403);
  }
}

export class ValidationError extends AppError {
  constructor(message: string, errors?: FieldErrors) {
    super(message, 422, errors);
  }
}

export class BadRequestError extends AppError {
  constructor(message: string, errors?: FieldErrors) {
    super(message, 400, errors);
  }
}