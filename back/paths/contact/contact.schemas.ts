import { z } from "zod";

export const contactOrderQuery = z.object({
  name: z.string(),
  email: z.email(),
  number: z.union([z.number(),z.string()]),
  message: z.string(),
  products: z.array(z.coerce.number().int().positive())
});

export type ContactOrderQuery = z.infer<typeof contactOrderQuery>;


