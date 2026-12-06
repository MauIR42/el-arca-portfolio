import { db } from "@/db/client";
import type { TagFilterOptions } from "./tag.schemas";
import { tagTable } from "@/db/schema";
import { and, eq, SQL } from "drizzle-orm";


export function findMany(options: TagFilterOptions){
    const conditions = and(
        (options.filters?.activeOnly) ? eq(tagTable.active, true) : undefined
    );
    return db.select({id:tagTable.id, name:tagTable.name, slug:tagTable.slug, active: tagTable.active})
    .from(tagTable).where(and(conditions)).orderBy(tagTable.id);

}