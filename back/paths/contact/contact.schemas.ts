import { z } from "zod";

export const contactOrderQuery = z.object({
  name: z.string(),
  email: z.email(),
  phone: z.union([z.number(),z.string()]),
  message: z.string(),
  products: z.array(z.coerce.number().int().positive())
});

export type ContactOrderQuery = z.infer<typeof contactOrderQuery>;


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
