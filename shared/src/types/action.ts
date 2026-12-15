import type { FieldErrors } from "./api";

export type ActionState<T = void> =
  | {
      status: "idle";
    }
  | {
      status: "success";
      data: T;
      message?: string;
    }
  | {
      status: "error";
      message: string;
      errors?: FieldErrors;
    };