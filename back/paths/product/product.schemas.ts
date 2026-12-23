import { basicQuery } from "@/shared/schemas";
import { z } from "zod";

export const productListQuery = basicQuery.extend({
  category: z.optional(z.string().max(100)),
  tags: z.union([z.string().max(100), z.array(z.string().max(100))])
    .transform((tags) => typeof tags === "string" ? [tags] : tags)
    .optional(),
  price_min: z.coerce.number().int().min(0).optional(),
  price_max: z.coerce.number().int().min(0).optional(),

}).transform(({ page, limit, query: search, price_min: priceMin, price_max: priceMax, ...rest }) => ({
  page,
  limit,
  filters: {
    ...rest,
    priceMax,
    priceMin,
    search
  },
}));

export type ProductListQuery = z.infer<typeof productListQuery> & {
  filters: {
    activeOnly: boolean;
  };
};

