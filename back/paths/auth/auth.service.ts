import type { Role, UserAuth } from "@el-arca/shared";
// import * as authRepository from "./auth.repository";
import * as userRepository from "@/paths/user/user.repository"
import { ForbiddenError } from "@/shared/errors";
import * as argon2 from "argon2";
export async function auth(username: string, password: string): Promise<UserAuth> {
  let user = await userRepository.findByEmail(username);
  if(!user)
    throw new ForbiddenError("Credenciales incorrectas")
  let isSamePass = await argon2.verify(user.passwordHash,password)
  if(!isSamePass)
    throw new ForbiddenError("Credenciales incorrectas")
  let permissions: any[] = [];
  let roles  = user.roles.map( (role) => {
    permissions = permissions.concat(role.permissions.map(perm => perm.name));
    console.log(permissions)
    return {id:role.id, name:role.name};
  });
  let userParsed = {
    ...user,
    permissions,
    roles
  }
  return userParsed;
}
