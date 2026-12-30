import { db } from "@/db/client"
import { categoryTable, mediaTable, productImageTable, productMaterialTable, productTable, productTagsTable, tagTable, UserTable } from "@/db/schema"
import { and, asc, eq, exists, gte, ilike, inArray, lte, or, sql } from "drizzle-orm"
import type { ProductListQuery } from "./product.schemas";
import type { ProductFormattedSchema, ProductSchema } from "@el-arca/shared/schemas/product";
import type { BaseProduct, Product } from "@el-arca/shared/types/product";
import "dotenv/config";
import { randomUUID } from "node:crypto";
import { BadRequestError } from "@/shared/errors";
type rawProduct = typeof productTable.$inferInsert & {id?: number | undefined};

export async function findManyDetailed({
  page,
  limit,
  filters
}: ProductListQuery) {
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
        materials: {
            columns: {id: true, name:true, active:true}
        }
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

export async function findById(id: number){
    let [obj] = await db.query.productTable.findMany({
    where: { id: id },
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
            materials: {
                columns: {id: true, name: true, active:true}
            }
        }
    })
    return obj;
}

const contentTypes: Record<string,string> = {
    'jpg': "image/jpeg",
    'jpeg': "image/jpeg",
    'png': "image/png",
    'webp': "image/webp"
}

export async function create(original: ProductFormattedSchema): Promise<BaseProduct | null>{
    console.log(original)
    let {name, active, dimensions, minimumQuantity, basePrice, description, category:categoryId } = original;
    let rawProduct: rawProduct = {name, active, dimensions, minimumQuantity, basePrice, description, categoryId }
    return await db.transaction(async (tx) => {
        let [product]: BaseProduct[] = await tx.insert(productTable).values(rawProduct).returning();
        if(! product)
            return null
        let {id:productId} = product;
        await tx.insert(productTagsTable).values(original.tags.map( tagId => ({productId, tagId}))).returning()
        await tx.insert(productMaterialTable).values(original.materials.map( materialId => ({productId, materialId}))).returning()
        let medias = await tx.insert(mediaTable).values(
            original.images.map( img => {
                let [originalFilename,extension] = img.name.split(".");
                let contentType = contentTypes[extension];
                return {
                bucket:process.env.UNPROCESSED_BUCKET!,
                objectKey:String(randomUUID()),
                contentType,
                sizeBytes: BigInt(img.size),
                originalFilename,
                width: Number(img.width),
                height: Number(img.height)
                }
            })
        ).returning();

        await tx.insert(productImageTable).values(medias.map( (m,idx) => ({
            sortOrder: original.images[idx].order,
            altText: original.images[idx].name.split(".")?.[0] ?? '',
            productId,
            mediaId: m.id
        }))) 
        product.images = medias.map( m => {
            let {objectKey, bucket, contentType} = m
            return {objectKey, bucket, contentType}
        });
        
        return product
    })
    
}

export async function patch(id:number, raw: Partial<ProductSchema>): Promise<BaseProduct | null>{
    return null
    // let [product] = await tx.update(productTable).set(rawProduct).where(and(eq(productTable.id, id))).returning({id:productTable.id, name: productTable.name,  active: productTable.active});
}

export async function doDelete(id: number): Promise<boolean> {
    let res = await db.delete(tagTable).where(and(eq(tagTable.id, id)))
    return true
}
