// import { PagginationResponse } from "../types/common";
// import { FilterConfig } from "../types/filter";
// import { Category, Product, Tag } from "../types/product";
import { PagginationResponse } from "@el-arca/shared/types/common";
import { apiFetch, apiFetchData } from "./api-connection";

import { cacheLife } from "next/cache";
import { Category, Product, Tag } from "@el-arca/shared/types/product";
import { FilterConfig } from "@el-arca/shared/types/filter";

export type GallerySearchParams = Record<string, string | string[] | undefined>;

export async function getProducts(params: GallerySearchParams = {}): Promise<PagginationResponse<Product>> {
    // "use cache";
    // cacheLife("hours");
    const query = new URLSearchParams();
    for (const key of ["page", "query", "category", "price_min", "price_max"]) {
        const value = params[key];
        if (typeof value === "string" && value !== "") query.set(key, value);
    }
    const tags = params.tag;
    for (const tag of typeof tags === "string" ? [tags] : tags ?? []) {
        query.append("tags", tag);
    }
    const search = query.toString();
    return apiFetchData<PagginationResponse<Product>>(search ? `/api/v1/product/?${search}` : "/api/v1/product/");
}

export async function getTags() : Promise<Tag[]>{
    "use cache";
    cacheLife("hours");
    return apiFetchData<Tag[]>("/api/v1/tag/all")
}

export async function getCategories() : Promise<Category[]>{
    "use cache";
    cacheLife("hours");
    return apiFetchData<Category[]>("/api/v1/category/all")
}

export async function getGalleryFilters() : Promise<FilterConfig[]> {
    const [categories, tags] = await Promise.all([
    getCategories(),
    getTags(),
  ]);

  return [
    {
      key: "category",
      label: "Categoría",
      type: "list",
      style: "list",
      options: categories.flatMap(({ slug, name }) =>
        slug ? [{ key: slug, label: name }] : [],
      ),
    },
    { key: "price", label: "Precio base", type: "range", min: 0, max: 1000 },
    {
      key: "tag",
      label: "Ocasión",
      type: "list",
      multiple: true,
      options: tags.flatMap(({ slug, name }) =>
        slug ? [{ key: slug, label: name }] : [],
      ),
    },
  ];

}
