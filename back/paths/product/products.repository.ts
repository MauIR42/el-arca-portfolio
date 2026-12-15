import { db } from "@/db/client"
import { categoryTable, mediaTable, productImageTable, productTable, productTagsTable, tagTable } from "@/db/schema"
import { and, asc, eq, exists, gte, ilike, inArray, lte, or, sql } from "drizzle-orm"
import type { repositoryOptions } from "./product.schemas";
import type { PagginationResponse } from "@el-arca/shared/types/common";
import type { Product } from "@el-arca/shared/types/product";

export async function findManyDetailed({
  page,
  limit,
  filters
}: repositoryOptions) {
const { activeOnly, search, category, tags, priceMax, priceMin } = filters ?? {};
const productFilter = (table: typeof productTable) => and(
    activeOnly ? eq(table.active, true) : undefined,
    search ? ilike(table.name, `%${search}%`) : undefined,
    category ? exists(db.select({ id: categoryTable.id }).from(categoryTable).where(and(
        eq(categoryTable.id, table.categoryId),
        or(ilike(categoryTable.name, `%${category}%`), ilike(categoryTable.slug, `%${category}%`)),
    ))) : undefined,
    tags?.length ? exists(db.select({ id: productTagsTable.tagId }).from(productTagsTable)
        .innerJoin(tagTable, eq(tagTable.id, productTagsTable.tagId))
        .where(and(
            eq(productTagsTable.productId, table.id),
            or(inArray(tagTable.name, tags), inArray(tagTable.slug, tags)),
        ))) : undefined,
    priceMin !== undefined ? gte(table.basePrice, priceMin) : undefined,
    priceMax !== undefined ? lte(table.basePrice, priceMax) : undefined,
);
const [items, totalItems] = await Promise.all([
  db.query.productTable.findMany({
    where: { RAW: (table) => productFilter(table) ?? sql`true` },
  with: { 
        category: {
            columns: {id:true,name: true, slug: true}
        }, 
        tags: {
            columns: {id:true,name: true, slug: true}
        }, 
        images: {
            columns: { altText: true, sortOrder: true, id: true } as const,
            orderBy: { sortOrder: "asc" as const},
            with: {
                media: {
                    columns: { objectKey: true, width: true, height: true, bucket: true } as const,
                }
            }
        },
    },
    orderBy: { id: "asc" as const },
    limit,
    offset: (page - 1) * limit,
  }),
  db.$count(productTable, productFilter(productTable)),
])
return {
    items,
    pagination: {
        page,
        limit,
        totalItems,
        totalPages: Math.ceil(totalItems / limit)
    }
};

  
}


export async function findManyByIds(ids: number[]) {
    if (ids.length === 0) return [];

    const firstImage = db.select({
    id: productImageTable.id,
    altText: productImageTable.altText,
    objectKey: mediaTable.objectKey,
    })
    .from(productImageTable)
    .innerJoin(mediaTable, eq(mediaTable.id, productImageTable.mediaId))
    .where(eq(productImageTable.productId, productTable.id))
    .orderBy(asc(productImageTable.sortOrder), asc(productImageTable.id))
    .limit(1)
    .as("first_image");
    const products = await db.select({
        id: productTable.id,
        name: productTable.name,
        description: productTable.description,
        image: {
        id: firstImage.id,
        altText: firstImage.altText,
        objectKey: firstImage.objectKey,
        },
    })
    .from(productTable)
    .leftJoinLateral(firstImage, sql`true`)
    .where(inArray(productTable.id, ids));
    return products;
}
