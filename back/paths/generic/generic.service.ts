import type { PagginationResponse } from "@el-arca/shared/types/common";
import * as genericRepository from "./generic.repository";
import type { BasicListQuery } from "@/shared/schemas";
import type { Tag } from "@el-arca/shared/types/product";
import type { CatalogSchema } from "@el-arca/shared/schemas/common";
import { BadRequestError } from "@/shared/errors";
import { error } from "node:console";

export async function listAll(){
    return genericRepository.findMany({
    filters: {
        activeOnly: true
    }
  });
    
}

export async function list(query: BasicListQuery): Promise<PagginationResponse<Tag>> {
  let res = await genericRepository.findManyPagination(query);
  return res
}

export async function create(raw: CatalogSchema): Promise<Tag>{
  let res = await genericRepository.create(raw);
  return res;
}

export async function doDelete(id: string): Promise<boolean>{
  console.log(id);
  if(! id || isNaN(id as unknown as number))
        throw new BadRequestError("Error en formulario", { id: ["Elemento requerido"]})
  let res = await genericRepository.doDelete(parseInt(id));
  return res;
}

export async function patch(id:string, raw: Partial<CatalogSchema>): Promise<Tag>{
  if(! id || isNaN(id as unknown as number))
        throw new BadRequestError("Error en formulario", { id: ["Elemento requerido"]})
  let res = await genericRepository.patch(parseInt(id), raw);
  return res

}