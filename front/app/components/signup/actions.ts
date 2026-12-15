"use server";

import { z } from "zod";
import { createUser } from "@/app/lib/user-api";

import type { ActionState } from "@el-arca/shared/types/action";
import type { User } from "@el-arca/shared/types/user";
import { signupSchema } from "@el-arca/shared/schemas/user";

export async function signUpUser(
  _previousState: ActionState<User>,
  actionPayload: FormData
): Promise<ActionState<User>> {

  const result = signupSchema.safeParse({
    email: actionPayload.get("email"),
    password: actionPayload.get("password"),
    confirmPassword: actionPayload.get("confirm-password"),
    name: actionPayload.get("name"),
    phone: actionPayload.get("phone"),
  });

  if (!result.success) {
    return {
      status: "error",
      message: "Revisa los datos ingresados",
      errors: z.flattenError(result.error).fieldErrors,
    };
  }

  const { confirmPassword, ...payload } = result.data;

  const response = await createUser(payload);

  if (!response.success) {
    return {
      status: "error",
      message: response.message,
      errors: response.errors,
    };
  }

  return {
    status: "success",
    data: response.data,
    message: response.message,
  };
}