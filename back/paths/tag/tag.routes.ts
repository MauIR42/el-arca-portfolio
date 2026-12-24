
import { validateQuery } from '@/middleware/query-validator';
import express from 'express';
import * as tagController from './tag.controller';
import { basicListQuery } from '@/shared/schemas';
import { baseSchema } from '@el-arca/shared/schemas/common';
import { authorize } from '@/middleware/authorizer';

export const tagRouter = express.Router();

tagRouter.get("/all", tagController.list);
tagRouter.get("/", tagController.pagList);

tagRouter.get("/admin/", authorize(["tag.read"]) ,validateQuery(basicListQuery) , tagController.PagAdminList)

tagRouter.patch("/:id/", authorize(["tag.patch"]), express.json(),validateQuery(baseSchema, 'body'), tagController.patch)
tagRouter.post("/", authorize(["tag.create"]), express.json(), validateQuery(baseSchema, 'body'), tagController.create)