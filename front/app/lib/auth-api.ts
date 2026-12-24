import "server-only";
import { apiFetchData, apiPost, apiRaw } from "./api-connection";
import type { Auth } from "@el-arca/shared/types/auth";
import { getSession } from "./sessions";
import { cache } from "react";

export async function passAuth(form: FormData){
    let username = form.get("email");
    let password = form.get("password");
    return apiRaw<Auth>("/api/v1/auth/login", {username, password});
}

export const authMe = cache( async (): Promise<Auth> => {
    const session = await getSession();
    if (!session) return { authenticated: false };

    return apiFetchData<Auth>("/api/v1/auth/me", {
        authenticated: true,
        cache: "no-store",
    });
})

export async function logoutUser() {
  const session = await getSession();

  if (!session) return;

  return apiPost<null>("/api/v1/auth/logout", {}, {
    authenticated: true,
  });
}
