import { fileURLToPath } from "node:url";
import { config } from "dotenv";
import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { defineRelations } from "drizzle-orm";
import { categoryTable, productTable, productTagsTable, tagTable, mediaTable, productImageTable } from "./schema";

config({ path: fileURLToPath(new URL("../.env", import.meta.url)) });

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl?.trim()) {
  throw new Error("DATABASE_URL is missing. Set it in back/.env or in the environment.");
}

export const pool = new Pool({
  connectionString: databaseUrl,
});

const relations = defineRelations(
  { categoryTable, productTable, productTagsTable, tagTable, productImageTable, mediaTable },
  (r) => ({
    productTable: {
      category: r.one.categoryTable({
        from: r.productTable.categoryId,
        to: r.categoryTable.id,
        optional: false,
      }),
      tags: r.many.tagTable({
        from: r.productTable.id.through(r.productTagsTable.productId),
        to: r.tagTable.id.through(r.productTagsTable.tagId),
      }),
      images: r.many.productImageTable({
        from: r.productTable.id,
        to: r.productImageTable.productId,
      }),
    },
    productImageTable: {
      media: r.one.mediaTable({
        from: r.productImageTable.mediaId,
        to: r.mediaTable.id,
        optional: false,
      }),
    },
  }),
);

export const db = drizzle({ client: pool, relations });
