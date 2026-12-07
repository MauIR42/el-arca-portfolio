import { db } from "@/db/client";
import { categoryTable } from "@/db/schema";

export function findMany() {
  return db.select({
    id: categoryTable.id,
    name: categoryTable.name,
    slug: categoryTable.slug,
  })
    .from(categoryTable)
    .orderBy(categoryTable.id);
}
