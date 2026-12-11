import { z } from "zod";

export const authQuery = z.object({
  username: z.string(),
  password: z.string()
});


export type AuthQuery = z.infer<typeof authQuery>