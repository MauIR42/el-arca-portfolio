import type { Dimension } from "@el-arca/shared/types/product";
import { integer, pgTable, varchar, timestamp, jsonb, boolean, text, bigint, unique, primaryKey } from "drizzle-orm/pg-core";

import { MEDIA_STATUSES } from "@el-arca/shared/types/common";
import { PRODUCT_STATUSES } from "@el-arca/shared/types/product";
import { pgEnum } from "drizzle-orm/pg-core";

export const productStatus = pgEnum("product_status", PRODUCT_STATUSES);
export const uploadStatus = pgEnum("upload_status", MEDIA_STATUSES);


export const categoryTable = pgTable("category", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  slug: varchar({ length: 255 }).notNull(),
  active: boolean().notNull().default(true),
  createdAt: timestamp("created_at",{precision: 3, withTimezone: true }).defaultNow(), //precision es el numero de fraccionales
  updatedAt: timestamp("updated_at",{precision: 3, withTimezone: true }).defaultNow() //precision es el numero de fraccionales

});

export const productTable = pgTable("product", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  dimensions: jsonb("dimensions").$type<Dimension>().notNull(),
  minimumQuantity: integer("minimum_quantity").notNull().default(1),
  description: text("description").notNull(),
  basePrice: integer("base_price").notNull().default(1),
  active: boolean().notNull().default(true),
  categoryId: integer("category_id").notNull().references(()=> categoryTable.id),
  status: productStatus().notNull().default("draft")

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
  updatedAt: timestamp("updated_at",{precision: 3, withTimezone: true }).defaultNow(), //precision es el numero de fraccionales
  status: uploadStatus().notNull().default("pending")
}, (table)=>[
  unique("bucket_object").on(table.bucket, table.objectKey)
]);

export const productImageTable = pgTable("product_image", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  sortOrder: integer("sort_order"),
  altText: varchar("alt_text",{ length: 255 }),
  productId: integer("product_id").notNull().references(()=> productTable.id,{
    onDelete: "cascade"
  }),
  mediaId: integer("media_id").notNull().references(()=> mediaTable.id,{
    onDelete: "cascade"
  }),
  createdAt: timestamp("created_at",{precision: 3, withTimezone: true }).defaultNow(), //precision es el numero de fraccionales
  updatedAt: timestamp("updated_at",{precision: 3, withTimezone: true }).defaultNow() //precision es el numero de fraccionales
}, (table)=>[
  unique("product_order").on(table.productId, table.sortOrder)
])

export const materialTable = pgTable("material", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  active: boolean().default(true).notNull()
});

//     - catalog:
//         - mdf
//         - pino
//         - etc


export const productMaterialTable = pgTable("product_material", {
  productId: integer("product_id").notNull().references(()=> productTable.id,{
    onDelete: "cascade"
  }),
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
  active: boolean().notNull().default(true),
  createdAt: timestamp("created_at",{precision: 3, withTimezone: true }).defaultNow(), //precision es el numero de fraccionales
  updatedAt: timestamp("updated_at",{precision: 3, withTimezone: true }).defaultNow() //precision es el numero de fraccionales

});


export const productTagsTable = pgTable("product_tag", {
  productId: integer("product_id").notNull().references(()=> productTable.id,{
    onDelete: "cascade"
  }),
  tagId: integer("tag_id").notNull().references(()=> tagTable.id),
}, (table) => [
  primaryKey({
    name: "product_tag_pk",
    columns: [table.productId, table.tagId]
  }),
]);


export const UserTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  email: varchar({ length: 255 }).notNull().unique(),
  emailVerifiedAt: timestamp("email_verified_at",{precision: 3, withTimezone: true }), //precision es el numero de fraccionales
  passwordHash: text("password_hash").notNull(),
  name: varchar({ length: 255 }).notNull(),
  phone: varchar({ length: 255 }).notNull(),
  createdAt: timestamp("created_at",{precision: 3, withTimezone: true }).defaultNow(), //precision es el numero de fraccionales
  updatedAt: timestamp("updated_at",{precision: 3, withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()), //precision es el numero de fraccionales
  active: boolean().notNull().default(true),
  lastLoginAt: timestamp("last_login_at",{precision: 3, withTimezone: true }),
});

export const RoleTable = pgTable("roles", {
  name: varchar({ length: 255 }).notNull().unique(),
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  createdAt: timestamp("created_at",{precision: 3, withTimezone: true }).defaultNow(), //precision es el numero de fraccionales
  updatedAt: timestamp("updated_at",{precision: 3, withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()), //precision es el numero de fraccionales
  active: boolean().notNull().default(true),
  description: text().notNull()
});

export const UserRoleTable = pgTable("user_role", {
  userId: integer("user_id").notNull().references(()=> UserTable.id, {
    onDelete: "cascade"
  }),
  roleId: integer("role_id").notNull().references(()=> RoleTable.id),
  createdAt: timestamp("created_at",{precision: 3, withTimezone: true }).defaultNow(), //precision es el numero de fraccionales
  updatedAt: timestamp("updated_at",{precision: 3, withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()), //precision es el numero de fraccionales
  active: boolean().notNull().default(true),
}, (table) => [
  primaryKey({
    name: "user_role_pk",
    columns: [table.userId, table.roleId]
  }),
]);

export const PermissionTable = pgTable("permission", {
  name: varchar({ length: 255 }).notNull().unique(),
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  createdAt: timestamp("created_at",{precision: 3, withTimezone: true }).defaultNow(), //precision es el numero de fraccionales
  updatedAt: timestamp("updated_at",{precision: 3, withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()), //precision es el numero de fraccionales
  active: boolean().notNull().default(true),
  description: text().notNull()
});

export const RolePermissionTable = pgTable("role_permission", {
  permissionId: integer("permission_id").notNull().references(()=> PermissionTable.id),
  roleId: integer("role_id").notNull().references(()=> RoleTable.id),
  createdAt: timestamp("created_at",{precision: 3, withTimezone: true }).defaultNow(), //precision es el numero de fraccionales
  updatedAt: timestamp("updated_at",{precision: 3, withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()), //precision es el numero de fraccionales
  active: boolean().notNull().default(true),
}, (table) => [
  primaryKey({
    name: "role_permission_pk",
    columns: [table.roleId, table.permissionId]
  }),
]);


