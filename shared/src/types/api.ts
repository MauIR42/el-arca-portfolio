export type FieldErrors = Record<string, string[] | undefined> ;

export type ApiSuccess<T> = {
  success: true;
  data: T;
  message?: string;
};

export type ApiError = {
  success: false;
  message: string;
  errors?: FieldErrors;
};

export type ApiResponse<T> = ApiSuccess<T> | ApiError;