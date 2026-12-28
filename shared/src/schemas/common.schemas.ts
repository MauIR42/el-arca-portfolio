import { z } from "zod";
export const idSchema = z.coerce.number().int().positive();

export type ValidationResult =
    | { ok: true }
    | { ok: false; fieldErrors: Partial<Record<string, string[]>> };


export const baseSchema = z.strictObject({
  id: z.optional(z.coerce.number()),
  name: z.string(),
  // slug: z.string().trim(),
  active: z.coerce.boolean().default(false)
});

export const catalogSchema = baseSchema.extend({
  slug: z.string().trim(),
});



export type CatalogSchema = z.infer<typeof catalogSchema>;
export type BasicSchema = z.infer<typeof baseSchema>;