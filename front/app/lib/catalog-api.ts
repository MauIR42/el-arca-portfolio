// import { PagginationResponse } from "../types/common";
// import { FilterConfig } from "../types/filter";
// import { Category, Product, Tag } from "../types/product";
import { PagginationResponse } from "@el-arca/shared/types/common";
import { apiFetch, apiFetchData, generateQueryParams } from "./api-connection";

import { cacheLife } from "next/cache";
import { Category, Product, Tag } from "@el-arca/shared/types/product";
import { FilterConfig } from "@el-arca/shared/types/filter";
import { getTags } from "./tag-api";
import { QueryParams } from "../types/query-params";
import { getCategories } from "./category-api";

export async function getProducts(params: QueryParams  = {}): Promise<PagginationResponse<Product>> {
    const search = generateQueryParams(params);
    console.log(search);
    return apiFetchData<PagginationResponse<Product>>(search ? `/api/v1/product/?${search}` : "/api/v1/product/");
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
