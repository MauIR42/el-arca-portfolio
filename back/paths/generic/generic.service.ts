import type { BaseCatalog, PagginationResponse } from "@el-arca/shared/types/common";
import * as genericRepository from "./generic.repository";
import type { BasicListQuery } from "@/shared/schemas";
import type { Tag } from "@el-arca/shared/types/product";
import type { CatalogSchema } from "@el-arca/shared/schemas/common";
import { BadRequestError } from "@/shared/errors";
import type { GenericRepositoryBuilder, RepositoryTable } from "./generic.repository";
import type { AnyPgTable, PgInsertValue } from "drizzle-orm/pg-core";

export class GenericServiceBuilder<K extends RepositoryTable> {

  genericRepository : GenericRepositoryBuilder<K>

  constructor(repository: GenericRepositoryBuilder<K>){
    this.genericRepository = repository
  }
  
  public async listAll(){
      return this.genericRepository.findMany({
      filters: {
          activeOnly: true
      }
    });
      
  }

  public async list(query: BasicListQuery): Promise<PagginationResponse<BaseCatalog>> {
    let res = await this.genericRepository.findManyPagination(query);
    return res
  }

  public async create(raw: PgInsertValue<K>): Promise<BaseCatalog>{
    let res = await this.genericRepository.create(raw);
    return res;
  }

  public async doDelete(id: string): Promise<boolean>{
    if(! id || isNaN(id as unknown as number))
          throw new BadRequestError("Error en formulario", { id: ["Elemento requerido"]})
    let res = await this.genericRepository.doDelete(parseInt(id));
    return res;
  }

  public async patch(id:string, raw: Partial<CatalogSchema>){
    if(! id || isNaN(id as unknown as number))
          throw new BadRequestError("Error en formulario", { id: ["Elemento requerido"]})
    let res = await this.genericRepository.patch(parseInt(id), raw);
    return res

  }

}

