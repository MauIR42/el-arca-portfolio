import { Category } from "@el-arca/shared/types/product";
import { cacheLife } from "next/cache";
import { apiFetchData, generateQueryParams } from "./api-connection";
import { QueryParams } from "../types/query-params";
import { PagginationResponse } from "@el-arca/shared/types/common";


export async function getCategories() : Promise<Category[]>{
    "use cache";
    cacheLife("hours");
    return apiFetchData<Category[]>("/api/v1/category/all")
}

export async function getPagingCategory(params: QueryParams = {}  ) : Promise<PagginationResponse<Category>>{
    // "use cache";
    // cacheLife("hours");
    const search = generateQueryParams(params);
    return apiFetchData<PagginationResponse<Category>>(search ? `/api/v1/category/admin/?${search}` : "/api/v1/category/admin/");
}