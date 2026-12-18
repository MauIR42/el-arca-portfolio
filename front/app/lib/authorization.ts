import "server-only";

import { redirect } from "next/navigation";
import { authMe } from "./auth-api";

export async function requirePermission(permission: string) {
  const session = await authMe();

  if (!session.authenticated) {
    redirect("/login");
  }

  if (!session.user.permissions.includes(permission)) {
    redirect("/forbidden");
  }

  return session.user;
}

export async function hasPermission(
  permission: string
): Promise<boolean> {
  const session = await authMe();
  console.log(session.authenticated)
  console.log(session.authenticated && session.user.permissions)
  return (
    session.authenticated &&
    session.user.permissions.includes(permission)
  );
}

export async function hasPermissions(
  modules: string[],
  permission: 'read' | 'add' | 'delete' | 'update'
):  Promise<string[]> {
  const session = await authMe();
  if(session.authenticated)
    return modules.filter( mod => session.user.permissions.includes(`${mod}.${permission}`) )
  else 
    return []
}