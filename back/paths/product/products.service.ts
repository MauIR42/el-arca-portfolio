import type { ProductListQuery } from "./product.schemas";
import * as productsRepository from "./products.repository";

export async function listPublic(query: ProductListQuery){
    return productsRepository.findManyDetailed({
    page: query.page,
    limit: query.limit,
    filters: {
        search: query.query,
        category: query.category,
        tags: query.tags,
    }
  });
    
}