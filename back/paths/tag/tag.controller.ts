import {type Request} from 'express';
import * as tagService from './tag.service';
import { success, type ApiRes } from '@/shared/response';
import type { Tag } from '@el-arca/shared/types/product';



export async function list(_req: Request, res: ApiRes<Tag[]>){
    const tag = await tagService.list();
    res.json(success(tag));
}