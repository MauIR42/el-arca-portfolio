import {type Request, type Response} from 'express';

import * as productsService from './products.service'
import type { ProductListQuery } from './product.schemas';
import { success, type ApiRes } from '@/shared/response';
import type { PagginationResponse } from '@el-arca/shared/types/common';
import type { Product } from '@el-arca/shared/types/product';

type ProductListLocals = {
  validatedQuery: ProductListQuery;
};

export async function list(_req: Request, res: ApiRes<PagginationResponse<Product>, ProductListLocals>){
    const products = await productsService.listPublic(res.locals.validatedQuery);
    res.json(success(products));
}