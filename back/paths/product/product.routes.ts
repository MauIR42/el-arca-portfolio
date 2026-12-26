
import { validateQuery } from '@/middleware/query-validator';
import { productListQuery } from './product.schemas';
import express from 'express';
import * as productsController from './products.controller';
import { authorize } from '@/middleware/authorizer';

export const productRouter = express.Router();


productRouter.get("/", validateQuery(productListQuery) , productsController.list)
productRouter.get("/admin/", authorize(["product.read"]) ,validateQuery(productListQuery) , productsController.listAdmin)