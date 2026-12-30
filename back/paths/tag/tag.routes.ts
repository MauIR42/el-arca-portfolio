
import { validateQuery } from '@/middleware/query-validator';
import express from 'express';
import * as tagController from './tag.controller';
import { basicListQuery } from '@/shared/schemas';
import { catalogSchema } from '@el-arca/shared/schemas/common';
import { authorize } from '@/middleware/authorizer';
import { tagTable } from '@/db/schema';

export const tagRouter = express.Router();


// tagRouter.get("/admin/", authorize(["tag.read"]) ,validateQuery(basicListQuery) , tagController.PagAdminList)
// tagRouter.patch("/:id/", authorize(["tag.patch"]), express.json(),validateQuery(catalogSchema, 'body'), tagController.patch)
// tagRouter.delete("/:id/", authorize(["tag.delete"]), tagController.doDelete)
// tagRouter.get("/all", tagController.list);
// tagRouter.get("/", tagController.pagList);
// tagRouter.post("/", authorize(["tag.create"]), express.json(), validateQuery(catalogSchema, 'body'), tagController.create)


export const tagConfig = {
  createSchema: catalogSchema,
  updateSchema: catalogSchema,
  queryList: basicListQuery,
  permissions: {
    read: "tag.read",
    create: "tag.create",
    update: "tag.patch",
    delete: "tag.delete",
  },
  table: tagTable
};