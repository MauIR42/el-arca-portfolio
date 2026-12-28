import { buildPublicImageUrl } from "@/utils/formatters";
import type { ProductListQuery } from "./product.schemas";
import * as productsRepository from "./products.repository";
import { setTimeout as delay } from 'node:timers/promises'
import type { DBRawProduct, Product, ProductResponse } from "@el-arca/shared/types/product";
import type { PagginationResponse } from "@el-arca/shared/types/common";
import { BadRequestError } from "@/shared/errors";
import type { ProductSchema } from "@el-arca/shared/schemas/product";
import { Storage } from "@/utils/cloud/aws";


export function mapUser( product: DBRawProduct): Product{
  console.log(product)
  console.log(product.images)
  return ({
    ...product,
    images: product.images.map(({ id, sortOrder, altText, media }: any) => ({
      id,
      order: sortOrder ?? undefined,
      name: altText ?? "",
      width: media.width ?? undefined,
      height: media.height ?? undefined,
      url: buildPublicImageUrl(media.objectKey),
    }))
  })
}

export async function listPublic(query: ProductListQuery): Promise<PagginationResponse<Product>>{
    const response = await productsRepository.findManyDetailed(query);
  const products: Product[] = response.items.map(mapUser) ;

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

export async function getById(id: string |string[]){
  if(! id || isNaN(id as unknown as number))
          throw new BadRequestError("Error en request", { id: ["Elemento requerido"]})
  return  mapUser( await productsRepository.findById(Number(id)))
}

export async function create(raw: ProductSchema): Promise<ProductResponse>{

  let product = await productsRepository.create(raw);
  if(!product)
    throw new BadRequestError("Error al crear un producto");
  let cloudObject = new Storage(process.env.ACCESS!,process.env.SECRET_ACCESS!,process.env.R2_ACCOUNT!);
  let promises = product.images!.map( img => {return cloudObject.putPresign(img.bucket,img.objectKey,img.contentType)})
  let presigned = await Promise.all(promises);
  let res: ProductResponse = {...product, images: presigned}
  return res;
}

export async function doDelete(id: string): Promise<boolean>{
  console.log(id);
  if(! id || isNaN(id as unknown as number))
        throw new BadRequestError("Error en formulario", { id: ["Elemento requerido"]})
  let res = await productsRepository.doDelete(parseInt(id));
  return res;
}

export async function patch(id:string, raw: Partial<ProductSchema>): Promise<ProductResponse | null>{
  if(! id || isNaN(id as unknown as number))
        throw new BadRequestError("Error en formulario", { id: ["Elemento requerido"]})
  let res = await productsRepository.patch(parseInt(id), raw);
  return null
}
