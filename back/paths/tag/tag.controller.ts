import {type Request} from 'express';
import * as tagService from './tag.service';
import { success, type ApiRes } from '@/shared/response';
import type { Tag } from '@el-arca/shared/types/product';
import type { PagginationResponse } from '@el-arca/shared/types/common';
import type { BasicListQuery, ListLocals } from '@/shared/schemas';
import type { CatalogSchema } from '@el-arca/shared/schemas/common';

export async function list(_req: Request, res: ApiRes<Tag[]>){
    const tag = await tagService.listAll();
    res.json(success(tag));
}

export async function pagList(_req: Request, res: ApiRes<PagginationResponse<Tag>, ListLocals<BasicListQuery>>){
    const tag = await tagService.list(res.locals.validatedQuery);
    res.json(success(tag));
}

export async function PagAdminList(_req: Request, res: ApiRes<PagginationResponse<Tag>, ListLocals<BasicListQuery>>){
    res.locals.validatedQuery.filters.activeOnly = false;
    pagList(_req,res);
}

export async function patch(_req: Request<{id:string}>, res: ApiRes<Tag, ListLocals<CatalogSchema>>){
    const tag = await tagService.patch(_req.params.id, res.locals.validatedQuery);
    res.json(success(tag))
}

export async function create(_req: Request, res: ApiRes<Tag, ListLocals<CatalogSchema>>){
    const tag = await tagService.create(res.locals.validatedQuery);
    res.json(success(tag))
}

export async function doDelete(_req: Request<{id:string}>, res: ApiRes<boolean>){
    const result = await tagService.doDelete(_req.params.id);
    res.json(success(result))
}