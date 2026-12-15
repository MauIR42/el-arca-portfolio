import type { Request, Response } from "express";
import * as categoryService from "./category.service";
import { success, type ApiRes } from "@/shared/response";
import type { Category } from "@el-arca/shared/types/product";

export async function list(_req: Request, res: ApiRes<Category[]>) {
  const categories = await categoryService.list();
  res.json(success(categories));
}
