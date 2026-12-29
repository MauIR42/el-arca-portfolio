import {type Request} from 'express';
import { success, type ApiRes } from '@/shared/response';
import type { BaseCatalog, PagginationResponse } from '@el-arca/shared/types/common';
import type { BasicListQuery, ListLocals } from '@/shared/schemas';
import type { CatalogSchema } from '@el-arca/shared/schemas/common';
import type { GenericServiceBuilder } from './generic.service';
import type { RepositoryTable } from './generic.repository';



export class GenericControllerBuilder<TTable extends RepositoryTable> {
    service: GenericServiceBuilder<TTable>;

    constructor(service: GenericServiceBuilder<TTable>){
        this.service = service;
    }


    public list = async (_req: Request, res: ApiRes<BaseCatalog[]>) =>{
        console.log("el service");
        console.log(this.service)
        const tag = await this.service.listAll();
        res.json(success(tag));
    }

    pagList = async (_req: Request, res: ApiRes<PagginationResponse<BaseCatalog>, ListLocals<BasicListQuery>>) => {
        const tag = await this.service.list(res.locals.validatedQuery);
        res.json(success(tag));
    }

    PagAdminList = async (_req: Request, res: ApiRes<PagginationResponse<BaseCatalog>, ListLocals<BasicListQuery>>) => {
        res.locals.validatedQuery.filters.activeOnly = false;
        this.pagList(_req,res);
    }

    patch = async (_req: Request<{id:string}>, res: ApiRes<BaseCatalog, ListLocals<CatalogSchema>>) => {
        const tag: BaseCatalog = await this.service.patch(_req.params.id, res.locals.validatedQuery) as unknown as BaseCatalog;
        res.json(success(tag))
    }

    create = async (_req: Request, res: ApiRes<BaseCatalog, ListLocals<CatalogSchema>>) => {
        const tag = await this.service.create(res.locals.validatedQuery as unknown as any);
        res.json(success(tag))
    }

    doDelete = async (_req: Request<{id:string}>, res: ApiRes<boolean>) => {
        const result = await this.service.doDelete(_req.params.id);
        res.json(success(result))
    }
}