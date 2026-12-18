"use server";
import { passAuth } from "@/app/lib/auth-api";
import { saveSession } from "@/app/lib/sessions";
import { ActionState } from "@el-arca/shared/types/action";

export async function loginWithPassword(form: FormData): Promise<ActionState>{
    const response = await passAuth(form);
    const upstream = await response.json();

    if (!upstream.success) {
    return {
      status: "error",
      message: upstream.message,
      errors: upstream.errors,
    };
    }

    await saveSession(response);
    return {
        status: "success",
        data: upstream.data,
        message: upstream.message,
    };
}

export async function loginWithGoogle(){

}


