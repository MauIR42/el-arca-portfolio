import * as authRepository from "./auth.repository";

export async function auth(username: string, password: string) {
  return authRepository.authUser(username, password);
}
