import { z } from "zod";

export const userQuery = z.object({
  email: z.email(),
  password: z.string(),
  name: z.string(),
  phone: z.string()
  
});


export type UserQuery = z.infer<typeof userQuery>