import { integer, pgTable, varchar, timestamp, jsonb, boolean, text, bigint, unique, primaryKey } from "drizzle-orm/pg-core";
import type { Dimensions } from "./types/common.ts";
// import { primaryKey } from "drizzle-orm/cockroach-core";

export const categoryTable = pgTable("category", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  slug: varchar({ length: 255 }).notNull(),
  createdAt: timestamp("created_at",{precision: 3, withTimezone: true }).defaultNow(), //precision es el numero de fraccionales
  updatedAt: timestamp("updated_at",{precision: 3, withTimezone: true }).defaultNow() //precision es el numero de fraccionales

});

export const productTable = pgTable("product", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  dimensions: jsonb("dimensions").$type<Dimensions>().notNull(),
  minimumQuantity: integer("minimum_quantity"),
  description: text("description").notNull(),
  basePrice: integer("base_price"),
  active: boolean(),
  categoryId: integer("category_id").notNull().references(()=> categoryTable.id)

});

export const mediaTable = pgTable("media", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  bucket: varchar({ length: 255 }).notNull(),
  objectKey: varchar("object_key",{ length: 255 }).notNull(),
  contentType: varchar("content_type",{ length: 255 }).notNull(),
  sizeBytes: bigint("size_bytes", { mode: "bigint" }),
  originalFilename: varchar("original_filename",{ length: 255 }).notNull(),
  width: integer(),
  height: integer(),
  createdAt: timestamp("created_at",{precision: 3, withTimezone: true }).defaultNow(), //precision es el numero de fraccionales
  updatedAt: timestamp("updated_at",{precision: 3, withTimezone: true }).defaultNow() //precision es el numero de fraccionales
    // unique (bucket, object_key)  
}, (table)=>[
  unique("bucket_object").on(table.bucket, table.objectKey)
]);

export const productImageTable = pgTable("product_image", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  sortOrder: integer("sort_order"),
  altText: varchar("alt_text",{ length: 255 }),
  productId: integer("product_id").notNull().references(()=> productTable.id),
  mediaId: integer("media_id").notNull().references(()=> mediaTable.id),
  createdAt: timestamp("created_at",{precision: 3, withTimezone: true }).defaultNow(), //precision es el numero de fraccionales
  updatedAt: timestamp("updated_at",{precision: 3, withTimezone: true }).defaultNow() //precision es el numero de fraccionales
}, (table)=>[
  unique("product_order").on(table.productId, table.sortOrder)
])

export const materialTable = pgTable("material", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  active: boolean().default(true)
});

//     - catalog:
//         - mdf
//         - pino
//         - etc


export const productMaterialTable = pgTable("product_material", {
  productId: integer("product_id").notNull().references(()=> productTable.id),
  materialId: integer("material_id").notNull().references(()=> materialTable.id),
}, (table) => [
  primaryKey({
    name: "product_material_pk",
    columns: [table.productId, table.materialId]
  }),
]);

export const tagTable = pgTable("tag", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  slug: varchar({ length: 255 }).notNull(),
  active: boolean(),
  createdAt: timestamp("created_at",{precision: 3, withTimezone: true }).defaultNow(), //precision es el numero de fraccionales
  updatedAt: timestamp("updated_at",{precision: 3, withTimezone: true }).defaultNow() //precision es el numero de fraccionales

});


export const productTagsTable = pgTable("product_tag", {
  productId: integer("product_id").notNull().references(()=> productTable.id),
  tagId: integer("tag_id").notNull().references(()=> tagTable.id),
}, (table) => [
  primaryKey({
    name: "product_tag_pk",
    columns: [table.productId, table.tagId]
  }),
]);
