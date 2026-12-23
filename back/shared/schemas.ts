import z from "zod"


export type FilterOptions = {
    search?: string
    activeOnly?: boolean
}


export const basicQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  query: z.optional(z.string().max(100)),
  sort: z.optional(z.string().max(20)),
  direction: z.optional(z.union([z.literal("asc"), z.literal("desc")]))
})

export const basicListQuery = basicQuery.transform(({ page, limit, sort, direction, ...filters }) => ({
  page,
  limit,
  sort,
  direction,
  filters,
}));;

export type BasicListQuery = Partial<z.infer<typeof basicListQuery>> & {
  filters: {
    activeOnly?: boolean;
  }
};


export type ListLocals<T> = {
  validatedQuery: T;
};