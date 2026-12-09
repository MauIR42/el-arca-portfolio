import { buildPublicImageUrl } from "@/utils/formatters";
import type { ProductListQuery } from "./product.schemas";
import * as productsRepository from "./products.repository";
import { setTimeout as delay } from 'node:timers/promises'

export async function listPublic(query: ProductListQuery){
    // await delay(7000)
    const response = await productsRepository.findManyDetailed({
    page: query.page,
    limit: query.limit,
    filters: {
        search: query.query,
        category: query.category,
        tags: query.tags,
        priceMin: query.price_min,
        priceMax: query.price_max,
    }
  });
  const products = response.items.map((product) => ({
    ...product,
    images: product.images.map(({ id, sortOrder, altText, media }) => ({
      id,
      order: sortOrder ?? undefined,
      name: altText ?? "",
      width: media.width ?? undefined,
      height: media.height ?? undefined,
      url: buildPublicImageUrl(media.objectKey),
    })),
  }));;

  return {
    ...response,
    items: products
  }
    
}


export async function listById(ids: number[]){
  const response = await productsRepository.findManyByIds(ids);
  return response.map( product => 
    ({
      ...product,
      image: {
        ...product.image,
        url: (product.image) ?  buildPublicImageUrl(product.image?.objectKey) : ""
      }
    })
  )

}
