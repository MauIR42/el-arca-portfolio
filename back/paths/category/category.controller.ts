import type { Request } from "express";
import * as categoryService from "./category.service";
import { success, type ApiRes } from "@/shared/response";
import type { Category } from "@el-arca/shared/types/product";
import type { PagginationResponse } from "@el-arca/shared/types/common";
import type { BasicListQuery, ListLocals } from "@/shared/schemas";

export async function list(_req: Request, res: ApiRes<Category[]>) {
  const categories = await categoryService.listAll();
  console.log(categories);
  res.json(success(categories));
}

export async function pagList(_req: Request, res: ApiRes<PagginationResponse<Category>, ListLocals<BasicListQuery>>){
    const tag = await categoryService.list(res.locals.validatedQuery);
    res.json(success(tag));
}

export async function PagAdminList(_req: Request, res: ApiRes<PagginationResponse<Category>, ListLocals<BasicListQuery>>){
    res.locals.validatedQuery.filters.activeOnly = false;
    pagList(_req,res);
}