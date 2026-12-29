import {type Request, type Response} from 'express';

import * as productsService from './products.service'
import type { ProductListQuery } from './product.schemas';
import { success, type ApiRes } from '@/shared/response';
import type { PagginationResponse } from '@el-arca/shared/types/common';
import type { Product, ProductResponse } from '@el-arca/shared/types/product';
import type { ListLocals } from '@/shared/schemas';
import type { ProductSchema } from '@el-arca/shared/schemas/product';

export async function list(_req: Request, res: ApiRes<PagginationResponse<Product>, ListLocals<ProductListQuery>>){
    const products = await productsService.listPublic(res.locals.validatedQuery);
    res.json(success(products));
}

export async function listAdmin(_req: Request, res: ApiRes<PagginationResponse<Product>, ListLocals<ProductListQuery>>){
    res.locals.validatedQuery.filters.activeOnly = false;
    list(_req,res);
}

export async function getById(_req: Request, res: ApiRes<Product>){
    const product = await productsService.getById(_req.params.id)
    res.json(success(product))
}

export async function patch(_req: Request<{id:string}>, res: ApiRes<ProductResponse, ListLocals<ProductSchema>>){
    const product = await productsService.patch(_req.params.id, res.locals.validatedQuery);
    // res.json(success(product))
}

export async function create(_req: Request, res: ApiRes<ProductResponse, ListLocals<ProductSchema>>){
    const product = await productsService.create(res.locals.validatedQuery);
    res.json(success(product))
}

export async function doDelete(_req: Request<{id:string}>, res: ApiRes<boolean>){
    const result = await productsService.doDelete(_req.params.id);
    res.json(success(result))
}
