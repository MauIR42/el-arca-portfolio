import {type Request, type Response} from 'express';

import * as productsService from './products.service'
import type { ProductListQuery } from './product.schemas';

type ProductListLocals = {
  validatedQuery: ProductListQuery;
};

export async function list(_req: Request, res: Response<any,ProductListLocals>){
    const products = await productsService.listPublic(res.locals.validatedQuery);
    res.json(products);
}