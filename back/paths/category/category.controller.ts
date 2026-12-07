import type { Request, Response } from "express";
import * as categoryService from "./category.service";

export async function list(_req: Request, res: Response) {
  const categories = await categoryService.list();
  res.json(categories);
}
