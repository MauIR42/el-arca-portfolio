import { fileURLToPath } from "node:url";
import { config } from "dotenv";
import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { defineRelations } from "drizzle-orm";
import { categoryTable, productTable, productTagsTable, tagTable, mediaTable, productImageTable, UserTable, RoleTable, UserRoleTable, PermissionTable, RolePermissionTable, materialTable, productMaterialTable } from "./schema";

config({ path: fileURLToPath(new URL("../.env", import.meta.url)) });

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl?.trim()) {
  throw new Error("DATABASE_URL is missing. Set it in back/.env or in the environment.");
}

export const pool = new Pool({
  connectionString: databaseUrl,
});

const relations = defineRelations(
  { categoryTable, productTable, productTagsTable, tagTable, productImageTable, productMaterialTable, materialTable, mediaTable, UserTable, RoleTable, UserRoleTable, PermissionTable, RolePermissionTable },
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
      materials: r.many.materialTable({
        from: r.productTable.id.through(r.productMaterialTable.productId),
        to: r.materialTable.id.through(r.productMaterialTable.materialId)
      })
    },
    productImageTable: {
      media: r.one.mediaTable({
        from: r.productImageTable.mediaId,
        to: r.mediaTable.id,
        optional: false,
      }),
    },
    UserTable: {
      roles: r.many.RoleTable({
        from: r.UserTable.id.through(r.UserRoleTable.userId),
        to: r.RoleTable.id.through(r.UserRoleTable.roleId)
      })
    },
    RoleTable: {
      permissions: r.many.PermissionTable({
        from: r.RoleTable.id.through(r.RolePermissionTable.roleId),
        to: r.PermissionTable.id.through(r.RolePermissionTable.permissionId)
      })
    }
  }),
);

export const db = drizzle({ client: pool, relations });
