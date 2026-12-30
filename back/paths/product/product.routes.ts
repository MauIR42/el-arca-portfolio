
import { validateQuery } from '@/middleware/query-validator';
import { productListQuery } from './product.schemas';
import express from 'express';
import * as productsController from './products.controller';
import { authorize } from '@/middleware/authorizer';
import { productFormattedSchema, productSchema } from '@el-arca/shared/schemas/product';

export const productRouter = express.Router();


productRouter.get("/", validateQuery(productListQuery) , productsController.list)
productRouter.get("/admin/", authorize(["product.read"]) ,validateQuery(productListQuery) , productsController.listAdmin)
productRouter.get("/admin/:id", authorize(["product.read"]), productsController.getById)
productRouter.patch("/:id", authorize(["product.update"]), express.json(),validateQuery(productFormattedSchema, 'body'), productsController.patch)
productRouter.delete("/:id", authorize(["product.update"]), productsController.doDelete)
productRouter.post("/", authorize(["product.create"]), express.json(),validateQuery(productFormattedSchema, 'body'), productsController.create)