import { db } from "@/db/client";
import { categoryTable, UserTable } from "@/db/schema";

import * as argon2 from "argon2";
import type { UserQuery } from "./user.schemas";

export async function create(user: UserQuery) {
  const passwordHash = await argon2.hash(user.password);
  let instance = await db.insert(UserTable).values({...user, passwordHash}).returning({id: UserTable.id});
  return instance
}
