
import { validateQuery } from '@/middleware/query-validator';
import { productListQuery } from './product.schemas';
import express from 'express';
import * as productsController from './products.controller';

export const productRouter = express.Router();


productRouter.get("/", validateQuery(productListQuery) , productsController.list)