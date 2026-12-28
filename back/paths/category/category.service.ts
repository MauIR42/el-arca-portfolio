import type { Category } from "@el-arca/shared/types/product";
import * as categoryRepository from "./category.repository";
import type { PagginationResponse } from "@el-arca/shared/types/common";
import type { BasicListQuery} from "@/shared/schemas";
import type { CatalogSchema } from "@el-arca/shared/schemas/common";
import { BadRequestError } from "@/shared/errors";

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

export async function create(raw: CatalogSchema): Promise<Category>{
  let res = await categoryRepository.create(raw);
  return res;
}

export async function doDelete(id: string): Promise<boolean>{
  console.log(id);
  if(! id || isNaN(id as unknown as number))
        throw new BadRequestError("Error en formulario", { id: ["Elemento requerido"]})
  let res = await categoryRepository.doDelete(parseInt(id));
  return res;
}

export async function patch(id:string, raw: Partial<CatalogSchema>): Promise<Category>{
  if(! id || isNaN(id as unknown as number))
        throw new BadRequestError("Error en formulario", { id: ["Elemento requerido"]})
  let res = await categoryRepository.patch(parseInt(id), raw);
  return res

}

