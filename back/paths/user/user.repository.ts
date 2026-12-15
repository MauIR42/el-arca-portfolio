import { db } from "@/db/client";
import { categoryTable, UserRoleTable, UserTable } from "@/db/schema";

import * as argon2 from "argon2";
import type { UserQuery } from "./user.schemas";

export async function create(user: UserQuery) {
  const passwordHash = await argon2.hash(user.password);
  let uId = 1;
  // try{
  //   await db.transaction(async (tx) => {
  //     uId = await tx.insert(UserTable).values({...user, passwordHash}).returning({id: UserTable.id});
  //     for(let id in uId ){
  //       console.log(id)
  //       await tx.insert(UserRoleTable).values({userId: Number(id), roleId:2}).returning({id: UserTable.id});
  //     }
  //   });
  // }
  // finally{
  //   await db.$client.end();
  // }
  // let instance = await db.insert(UserTable).values({...user, passwordHash}).returning({id: UserTable.id});
  return uId
}
