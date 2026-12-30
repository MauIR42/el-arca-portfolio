import { PagginationResponse } from "@el-arca/shared/types/common";
import { QueryParams } from "../types/query-params";
import { apiDelete, apiFetchData, apiPatch, apiPost, generateQueryParams } from "./api-connection";
import { BasicSchema, CatalogSchema } from "@el-arca/shared/schemas/common";
import { Category, Material, Product, ProductResponse, Tag } from "@el-arca/shared/types/product";

export type CatalogMap = {
    tag: Tag;
    category: Category;
    product: Product;
    material: Material;
};

export type CatalogMutationMap = {
    tag: Tag;
    category: Category;
    product: ProductResponse;
    material: Material;
};

type PaginatedCatalog = Extract<CatalogType, "tag" | "category" | "product" | "material">;
export type WritableCatalog = Extract<CatalogType, "tag" | "category" | "product" | 'material'>;

export type CatalogType = keyof CatalogMap;

export async function getPaging<K extends PaginatedCatalog>(type: K, params: QueryParams = {}  ) : Promise<PagginationResponse<CatalogMap[K]>>{
    const search = generateQueryParams(params);
    let url: `/api/${string}` = search ? `/api/v1/${type}/admin/?${search}` : `/api/v1/${type}/admin/`;
    return apiFetchData<PagginationResponse<CatalogMap[K]>>(url,{authenticated: true});
}

export async function get<K extends PaginatedCatalog>(type: K, params: QueryParams = {}  ) : Promise<CatalogMap[K][]>{
    // "use cache";
    // cacheLife("hours");
    return apiFetchData<CatalogMap[K][]>(`/api/v1/${type}/all`)
}

export async function getById<K extends PaginatedCatalog>(type: K, id:number  ) : Promise<CatalogMap[K]>{

    let url: `/api/${string}` = `/api/v1/${type}/admin/${id}`;
    console.log(url)
    return apiFetchData<CatalogMap[K]>(url,{authenticated: true});
}

export async function patch<K extends WritableCatalog>(type: K, id:number, form: BasicSchema) {
    return apiPatch<CatalogMutationMap[K]>(`/api/v1/${type}/${id}`, form, {authenticated: true});
}

export async function create<K extends WritableCatalog>(type: K,form: BasicSchema) {
    return apiPost<CatalogMutationMap[K]>(`/api/v1/${type}/`, form, {authenticated: true});
}

export async function deleteE<K extends WritableCatalog>(type: K,id: number){
    return apiDelete<boolean>(`/api/v1/${type}/${id}`, {authenticated: true, method: "DELETE"})
}