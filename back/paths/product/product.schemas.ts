import { z } from "zod";

export const productListQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
  query: z.optional(z.string().max(100)),
  category: z.optional(z.string().max(100)),
  tags: z.optional(z.array(z.string().max(100))),
  price_min: z.optional(z.coerce.number().int().min(1).default(1)),
  price_max: z.optional(z.coerce.number().int().min(1).default(1)),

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