import z from "zod";
import { baseSchema } from "./common.schemas";


export const productSchema = baseSchema.extend({
    // dimensions: z.object({
    width: z.coerce.number(),
    height: z.coerce.number(),
    depth: z.optional(z.coerce.number()),
    unit: z.literal(["cm","m","mm","inch","ft"]).default("cm"),
    // }),
    minimumQuantity: z.coerce.number().min(1),
    basePrice: z.coerce.number().min(1),
    description: z.string(),
    tags: z.array(z.coerce.number()),
    images: z.array(z.object({
        name: z.string().regex(/\.(jpg|jpeg|png|webp)$/i,"Formato de imagen no permitido"),
        width: z.string(),
        height: z.string(),
        order: z.coerce.number(),
        size: z.number()
    })),
    category: z.coerce.number().min(1)
}).transform(({width,height,depth,unit,...all})=>({
    ...all,
    dimensions: {
        width,
        height,
        depth,
        unit
    }
}));

export type ProductSchema = z.infer<typeof productSchema>;