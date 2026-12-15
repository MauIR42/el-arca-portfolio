import type { Response } from "express";
import type { ApiResponse } from "@el-arca/shared/types/api";

export type ApiRes<
  T,
  Locals extends Record<string, any> = Record<string, never>
> = Response<ApiResponse<T>, Locals>;

import type {
  ApiSuccess,
  ApiError,
  FieldErrors,
} from "@el-arca/shared/types/api";

export function success<T>(
  data: T,
  message?: string
): ApiSuccess<T> {
  return {
    success: true,
    data,
    message,
  };
}

export function failure(
  message: string,
  errors?: FieldErrors
): ApiError {
  return {
    success: false,
    message,
    errors,
  };
}