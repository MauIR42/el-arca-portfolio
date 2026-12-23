
import { validateQuery } from '@/middleware/query-validator';
import express from 'express';
import * as tagController from './tag.controller';
import { basicListQuery } from '@/shared/schemas';

export const tagRouter = express.Router();

tagRouter.get("/all", tagController.list);
tagRouter.get("/", tagController.pagList);

tagRouter.get("/admin/", validateQuery(basicListQuery) , tagController.PagAdminList)