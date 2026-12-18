"use server";

import { logoutUser } from "@/app/lib/auth-api";
import { deleteSession } from "@/app/lib/sessions";
import { redirect } from "next/navigation";

export async function logout() {
  const response = await logoutUser();

  if (response && !response.success) {
    throw new Error(response.message);
  }

  await deleteSession();

  redirect("/login");
}