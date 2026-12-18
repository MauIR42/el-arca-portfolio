import { ConflictError } from "@/shared/errors";
import * as userRepository from "./user.repository";
import type { UserQuery } from "./user.schemas";

export async function createUser(user: UserQuery) {
  let createdUser = await userRepository.create(user);
  if(!createdUser)
    throw new ConflictError("No fue posible crear el usuario", { email:["El correo ya se encuentra registrado"]});
  return createUser;
}
