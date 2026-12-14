import { db } from "@/db/client";
import { categoryTable } from "@/db/schema";

import * as argon2 from "argon2";

export function authUser(username: string, password: string) {
  return true
}
