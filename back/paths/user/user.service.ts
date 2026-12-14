import * as userRepository from "./user.repository";
import type { UserQuery } from "./user.schemas";

export async function createUser(user: UserQuery) {
  return userRepository.create(user);
}
