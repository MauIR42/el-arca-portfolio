import { cacheLife, cacheTag } from "next/cache";
import { apiDelete, apiFetchData, apiPatch, apiPost, generateQueryParams } from "./api-connection";
import { Tag } from "@el-arca/shared/types/product";
import { PagginationResponse } from "@el-arca/shared/types/common";
import { QueryParams } from "../types/query-params";
import { CatalogSchema } from "@el-arca/shared/schemas/common";


export async function getTags() : Promise<Tag[]>{
    "use cache";
    cacheLife("hours");
    cacheTag("tag")
    return apiFetchData<Tag[]>("/api/v1/tag/all")
}