import { db } from "@/db/client"
import { categoryTable, productTable, tagTable } from "@/db/schema"
import { and, asc, eq, gte, ilike, inArray, lte, or } from "drizzle-orm"
import type { repositoryOptions } from "./product.schemas";

export function findManyDetailed({
  page,
  limit,
  filters
}: repositoryOptions) {
    let {activeOnly,search,category,tags,priceMax,priceMin} = filters!;
priceMin = priceMin ?? priceMax;
priceMax = priceMax ?? priceMin;
let query = {
  where: {
    ...(activeOnly ? {active: true} : {}),
    ...(search ? {name: { ilike: `%${search}%` } } : {}),
    ...(category ? {"category": {
        OR: [
            {name: { ilike : `%${category}%` }},
            {slug: { ilike : `%${category}%` }},
        ]}} : {} ),
    ...(tags ? {"tags": {
        OR: [
            {name: { in : tags }},
            {slug: { in : tags }},
        ]}} : {} ),
    ...(priceMax ? { basePrice: { gte: priceMax, lte: priceMin } }: {})

  },
  with: { 
        category: {
            columns: {id:true,name: true, slug: true}
        }, 
        tags: {
            columns: {id:true,name: true, slug: true}
        }, 
        images: {
            columns: {altText:true, sortOrder:true, id:true},
            orderBy: { sortOrder: "asc" as const},
            with: {
                media: {
                    columns: { objectKey: true, width: true, height: true, bucket: true}
                }
            }
        },
    },
    orderBy: { id: "asc" as const },
    limit,
    offset: (page - 1) * limit,
}
// console.log(query)
return db.query.productTable.findMany(query);

  
}
