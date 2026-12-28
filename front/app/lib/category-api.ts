import { Category } from "@el-arca/shared/types/product";
import { cacheLife } from "next/cache";
import { apiDelete, apiFetchData, apiPatch, apiPost, generateQueryParams } from "./api-connection";
import { QueryParams } from "../types/query-params";
import { PagginationResponse } from "@el-arca/shared/types/common";
import { CatalogSchema } from "@el-arca/shared/schemas/common";


export async function getCategories() : Promise<Category[]>{
    "use cache";
    cacheLife("hours");
    return apiFetchData<Category[]>("/api/v1/category/all")
}