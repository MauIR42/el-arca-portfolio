import type { Category } from "@el-arca/shared/types/product";
import * as categoryRepository from "./category.repository";
import type { PagginationResponse } from "@el-arca/shared/types/common";
import type { ApiRes } from "@/shared/response";
import type { BasicListQuery, ListLocals } from "@/shared/schemas";

export async function listAll() {
  return categoryRepository.findMany({
    filters: {
        activeOnly: true
    }
  });
}

export async function list(query: BasicListQuery): Promise<PagginationResponse<Category>> {
  let res = await categoryRepository.findManyPagination(query);
  console.log(res);
  return res
}

