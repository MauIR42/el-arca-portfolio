import { z } from "zod";

export const productListQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(6),
  query: z.optional(z.string().max(100)),
  category: z.optional(z.string().max(100)),
  tags: z.union([z.string().max(100), z.array(z.string().max(100))])
    .transform((tags) => typeof tags === "string" ? [tags] : tags)
    .optional(),
  price_min: z.coerce.number().int().min(0).optional(),
  price_max: z.coerce.number().int().min(0).optional(),

});

export type ProductListQuery = z.infer<typeof productListQuery>;


export type repositoryOptions = {

    page: number,
    limit: number,
    filters? : {
        search?: string
        activeOnly?: boolean
        tags?: string[]
        category?: string
        priceMin? : number
        priceMax? : number
    }
    
}
