import {type Request} from 'express';
import * as tagService from './tag.service';
import { success, type ApiRes } from '@/shared/response';
import type { Tag } from '@el-arca/shared/types/product';
import type { PagginationResponse } from '@el-arca/shared/types/common';
import type { BasicListQuery, ListLocals } from '@/shared/schemas';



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