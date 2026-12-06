import {type Request, type Response} from 'express';
import * as tagService from './tag.service';



export async function list(_req: Request, res: Response){
    const products = await tagService.list();
    res.json(products);
}