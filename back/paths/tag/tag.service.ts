import type { PagginationResponse } from "@el-arca/shared/types/common";
import * as tagRepository from "./tag.repository";
import type { BasicListQuery } from "@/shared/schemas";
import type { Tag } from "@el-arca/shared/types/product";

export async function listAll(){
    return tagRepository.findMany({
    filters: {
        activeOnly: true
    }
  });
    
}

export async function list(query: BasicListQuery): Promise<PagginationResponse<Tag>> {
  let res = await tagRepository.findManyPagination(query);
  return res
}