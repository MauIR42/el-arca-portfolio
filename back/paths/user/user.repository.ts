import { db } from "@/db/client";
import { UserRoleTable, UserTable } from "@/db/schema";

import * as argon2 from "argon2";
import type { UserQuery } from "./user.schemas";
import { eq } from "drizzle-orm";
// import { ConflictError } from "@/shared/errors";

export async function create(user: UserQuery) {
  const passwordHash = await argon2.hash(user.password);
  let userInstance;
  await db.transaction(async (tx) => {
    [userInstance] = await tx.insert(UserTable).values({...user, passwordHash}).onConflictDoNothing({
    target: UserTable.email,
  }).returning({id: UserTable.id, email: UserTable.email, name: UserTable.name});
  console.log(userInstance)
  if(! userInstance ){
    return null;
  }
    await tx.insert(UserRoleTable).values({userId: Number(userInstance.id), roleId:3});
  });
  // let instance = await db.insert(UserTable).values({...user, passwordHash}).returning({id: UserTable.id});
  return userInstance
}

export async function findByEmail(email: string){
  // return await db.select().from(UserTable).where(eq(UserTable.email,email)) ?? undefined
  return db.query.UserTable.findFirst({
    where: {
      email,
      active: true
    },
    columns: {
      id: true,
      name: true,
      email: true,
      passwordHash: true
    },
    with:{
      roles: {
        where: {
          active: true
        },
        columns: {
          id: true,
          name: true
        },
        with: {
          permissions: {
            where:{
              active: true
            },
            columns: {
              id: true,
              name: true
            }
          }
        }
      }
    }
  })
}