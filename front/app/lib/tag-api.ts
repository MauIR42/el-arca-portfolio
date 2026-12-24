import { cacheLife, cacheTag } from "next/cache";
import { apiFetchData, apiPatch, apiPost, generateQueryParams } from "./api-connection";
import { Tag } from "@el-arca/shared/types/product";
import { PagginationResponse } from "@el-arca/shared/types/common";
import { QueryParams } from "../types/query-params";
import { BasicSchema } from "@el-arca/shared/schemas/common";


export async function getTags() : Promise<Tag[]>{
    "use cache";
    cacheLife("hours");
    cacheTag("tags")
    return apiFetchData<Tag[]>("/api/v1/tag/all")
}

export async function getPagingTags(params: QueryParams = {}  ) : Promise<PagginationResponse<Tag>>{
    // "use cache";
    // cacheLife("hours");
    const search = generateQueryParams(params);
    let url: `/api/${string}` = search ? `/api/v1/tag/admin/?${search}` : "/api/v1/tag/admin/";
    return apiFetchData<PagginationResponse<Tag>>(url,{authenticated: true});
}

export async function patchTag(id:number, form: BasicSchema) {
    console.log(form);
    return apiPatch<Tag>(`/api/v1/tag/${id}`, form, {authenticated: true});
}

export async function createTag(form: BasicSchema) {
    console.log(form);
    return apiPost<Tag>("/api/v1/tag/", form, {authenticated: true});
}