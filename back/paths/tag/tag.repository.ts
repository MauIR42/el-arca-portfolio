import { db } from "@/db/client";
import { tagTable } from "@/db/schema";
import type { BasicListQuery } from "@/shared/schemas";
import { and, asc, desc, eq, ilike, or, SQL } from "drizzle-orm";
import type { PgColumn } from "drizzle-orm/pg-core";

type OrderByDict = Record<string,PgColumn>;

const orderBy: OrderByDict  = {
    id: tagTable.id,
    name: tagTable.name,
    slug: tagTable.slug
}

export function findMany(options: BasicListQuery){
    console.log("new request");
    let {sort, direction} = options;
    const conditions = buildConditions(options);
    const main = db.select({id:tagTable.id, name:tagTable.name, slug:tagTable.slug, active: tagTable.active})
    .from(tagTable).where(and(conditions)).orderBy(buildOrderBy(orderBy, sort,direction ));
    return main;
}

export async function findManyPagination(options: BasicListQuery){
    let main = findMany(options);
    let {limit, page} = options;
    const full = main.limit(limit!).offset( (page! - 1) * limit!)
    const conditions = buildConditions(options);
    let count = db.$count(tagTable, conditions);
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
    activeOnly ? eq(tagTable.active, true) : undefined,
    query ? or( ilike(tagTable.name, `%${query}%`), ilike(tagTable.slug, `%${query}%`))  : undefined
  );
}

function buildOrderBy(orderDict: OrderByDict, sort: string = 'id', direction: 'asc' | 'desc' | undefined ){
    console.log(sort, direction)
    sort = sort ?? 'id'
    let func = direction == "desc" ? desc : asc;
    return func(orderDict[sort])

}