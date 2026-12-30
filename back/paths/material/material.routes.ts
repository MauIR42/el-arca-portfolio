import { materialTable } from "@/db/schema";
import { basicListQuery } from "@/shared/schemas";
import { baseSchema } from "@el-arca/shared/schemas/common";


export const materialConfig = {
  createSchema: baseSchema,
  updateSchema: baseSchema,
  queryList: basicListQuery,
  permissions: {
    read: "material.read",
    create: "material.create",
    update: "material.patch",
    delete: "material.delete",
  },
  table: materialTable
};