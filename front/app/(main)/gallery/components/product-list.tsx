'use client';
import { Suspense, useEffect, useState } from "react"
import Pagination from "./paggination"
import PaginationSkeleton from "../../../components/skelletons/paggination";
import useEmblaCarousel from 'embla-carousel-react'
import Image from "next/image";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import clsx from "clsx";
import { FaHeart } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import TagList from "./pill";
import { useOrderDraft } from "@/app/context/order-context";
import type { PagginationResponse } from "@el-arca/shared/types/common";
import type { Product, Tag } from "@el-arca/shared/types/product";


export function ProductCarousel({images, name}: {images: Product["images"], name:string}) {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false });
    const [selectedIndex, setSelectedIndex] = useState(0);
    useEffect(() => {
      if (!emblaApi) return;

      const updateIndex = () => {
        setSelectedIndex(emblaApi.selectedScrollSnap());
      };

      emblaApi.on("select", updateIndex);

      updateIndex();

      return () => {
        emblaApi.off("select", updateIndex);
      };
    }, [emblaApi]);

  return (
    <div className="embla relative flex aspect-[4/3] w-full min-w-0 flex-col overflow-hidden rounded-t-2xl bg-gray-50">
      <div className="embla__viewport h-full w-full" ref={emblaRef}>
        <div className="embla__container h-full">
          {images.map((image, index) => (
            <div className="embla__slide " key={image.id} >
                <div className="relative h-full w-full group">
                    <Image
                        src={image.url}
                        alt={image.name || `${name} - ${index + 1}`}
                        width={image.width}
                        height={image.height}
                        className="h-full w-full object-contain"
                    />
                    
                    {emblaApi?.canScrollPrev && <button type="button" onClick={() => emblaApi?.scrollPrev()}  
                        className={
                          clsx("cursor-pointer absolute bg-white/50 left-0 top-1/2  text-white hidden group-hover:block ml-2 w-8 h-8 rounded-full text-center  flex items-center  justify-items-center hover:bg-white/80",
                           {})}>
                            <FaAngleLeft className="relative text-black grow"></FaAngleLeft>
                    </button>}
                    {emblaApi?.canScrollNext &&<button type="button" onClick={() => emblaApi?.scrollNext()} 
                        className="cursor-pointer absolute right-0 top-1/2 bg-white/50 bg-opacity-10 text-white group-hover:block
                          mr-2 w-8 h-8 rounded-full text-center hidden flex items-center  justify-items-center hover:bg-white/80">
                            <FaAngleRight className="relative text-black grow"></FaAngleRight>
                    </button>}

                    <div className="absolute inset-x-2 bottom-2 flex flex-wrap justify-center gap-2">
                      {images.map((image, index)=>(
                          <button key={image.id} className={clsx("size-2 shrink-0 rounded-full bg-gray-500/60", {"w-4  bg-white": selectedIndex == index})}></button>
                          // {index} 
                      ))}
                    </div>
                </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProductCard({product} : { product: Product }){
  const { isSelected, toggleProduct } = useOrderDraft();
  let selected = isSelected(product.id);
  let unit = product.dimensions.unit;
  return (<div  className="h-full w-full min-w-0 overflow-hidden rounded-2xl bg-white shadow-md">
      <div className="relative">
        <ProductCarousel images={product.images} name={`${product.name}-${product.id} ` } />
        <button className={clsx("absolute top-3 right-3 w-9 h-9 rounded-full cursor-pointer transition-colors duration-200 ease-in-out", {"bg-primary": selected, "bg-white/90": !selected})} 
                onClick={() => toggleProduct(product)}>{(selected) ? <FaHeart className="mx-auto text-white"></FaHeart> : <FaRegHeart className="mx-auto"></FaRegHeart>}</button>
      </div>
      
      <div className="px-4 py-3 sm:px-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
            <p className="text-primary text-xs my-auto">{product.category.name}</p>
            <p className="my-auto text-xs rounded bg-gray-400 text-white px-1 py-[0.2rem]">desde: ${product.basePrice} mxn</p>
          </div>
          
          <h3 className="my-3 text-lg font-semibold wrap-anywhere">{product.name}</h3>
          <p className="text-sm mb-2">Ancho: {product.dimensions.depth} {unit} Alto: {product.dimensions.height} {unit} Largo: {product.dimensions.width} {unit}</p>
          <p className="text-sm leading-relaxed wrap-anywhere text-gray-600">{product.description} </p>
      </div>
      <div className="mx-4 my-4 flex min-w-0 sm:mx-5">
        <TagList<Tag> items={product.tags} getKey={(tag)=>tag.id} getLabel={(tag)=>tag.name} maxVisible={4}></TagList>
      </div>  
  </div>)

}

export default  function ProductList( {productsResponse}: {productsResponse : PagginationResponse<Product>}) {
    const products: Product[] =  productsResponse.items;
    let totalPages = productsResponse.pagination.totalPages;
    
    return (<div>
            {
              (products.length) ? <div className="flex flex-col gap-4 mt-5 align-center justify-center">
                <div className="grid w-full min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {products.map((product) => {
                        return <ProductCard key={product.id} product={product}></ProductCard>
                    })}
                </div>
                <Suspense fallback={<PaginationSkeleton />}>
                    <Pagination totalPages={totalPages}></Pagination>
                </Suspense>
            </div> : <p>no hay productos</p>
            }
            
        </div>)
}


// export default function
