import { db } from "@/db/client";
import { categoryTable } from "@/db/schema";
import type { BasicListQuery } from "@/shared/schemas";
import { and, eq, ilike, or, SQL } from "drizzle-orm";

export function findMany(options: BasicListQuery){
  const conditions = buildConditions(options);
  return db.select({
    id: categoryTable.id,
    name: categoryTable.name,
    slug: categoryTable.slug,
  }).from(categoryTable).where(and(conditions)).orderBy(categoryTable.id);
}


export async function findManyPagination(options: BasicListQuery){
    let main = findMany(options);
    let {limit, page} = options;
    const full = main.limit(limit!).offset( (page! - 1) * limit!)
    const conditions = buildConditions(options);
    let count = db.$count(categoryTable, conditions);
    let result = await Promise.all([full,count]);
    let totalItems = result[1];
    return {
        items: result[0],
        pagination: {
            page: page!,
            limit: limit!,
            totalItems,
            totalPages: Math.ceil(totalItems / limit!)
        }
    };
}

function buildConditions(options: BasicListQuery): SQL | undefined {
    let {activeOnly, query} = options.filters; 
  return and(
    activeOnly ? eq(categoryTable.active, true) : undefined,
    query ? or( ilike(categoryTable.name, `%${query}%`), ilike(categoryTable.slug, `%${query}%`))  : undefined
  );
}
