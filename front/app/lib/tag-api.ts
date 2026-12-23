import { cacheLife } from "next/cache";
import { apiFetchData, generateQueryParams } from "./api-connection";
import { Tag } from "@el-arca/shared/types/product";
import { PagginationResponse } from "@el-arca/shared/types/common";
import { QueryParams } from "../types/query-params";


export async function getTags() : Promise<Tag[]>{
    "use cache";
    cacheLife("hours");
    return apiFetchData<Tag[]>("/api/v1/tag/all")
}

export async function getPagingTags(params: QueryParams = {}  ) : Promise<PagginationResponse<Tag>>{
    // "use cache";
    // cacheLife("hours");
    const search = generateQueryParams(params);
    return apiFetchData<PagginationResponse<Tag>>(search ? `/api/v1/tag/admin/?${search}` : "/api/v1/tag/admin/");
}
