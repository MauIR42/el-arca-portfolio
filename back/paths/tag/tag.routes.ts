
import { validateQuery } from '@/middleware/query-validator';
// import { productListQuery } from './product.schemas';
import express from 'express';
import * as tagController from './tag.controller';

export const tagRouter = express.Router();

tagRouter.get("/all", tagController.list)