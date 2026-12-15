

import { Suspense } from "react";
import Filter, { FilterPills } from "../../components/gallery/filter";
import Search from "../../components/gallery/search-bar";
import ProductList from "../../components/gallery/productList";
import type { FilterConfig } from "@el-arca/shared/types/filter";
import { getProducts, getGalleryFilters, type GallerySearchParams } from "@/app/lib/catalog-api";
import ProductGridSkeleton from "@/app/components/skelletons/grid";
import FilterSkeleton from "@/app/components/skelletons/filter";
import SearchBarSkeleton from "@/app/components/skelletons/search-bar";
import PillRow from "@/app/components/skelletons/pills";


export type ProductUrlProps = {
  searchParams?: Promise<GallerySearchParams>;
}


export default function Home(props: ProductUrlProps) {
    let filters: Promise<FilterConfig[]> =  getGalleryFilters();

    return (<div className=" min-h-screen bg-gradient-to-br from-[#FFF5F7] via-[#FFF8E7] to-[#F0F4FF] text-black">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
            <div className="text-center">
                <h1 className="mb-2 text-3xl font-bold sm:text-4xl">Galería de productos</h1>
                <p className="mx-auto max-w-3xl text-base text-gray-600 sm:text-lg">Busca entre nuestro catálogo de productos, agrega productos para crear una orden <br className="hidden sm:block" />
                    y ¡Empieza a explorar la personalización y futura entrega de tu pedido!
                </p>
            </div>
            <div className="mx-auto mt-5 max-w-2xl sm:mt-8">
                <Suspense fallback={<SearchBarSkeleton />}>
                    <Search placeholder="Buscar productos por nombre..." ></Search>
                    {/* <SearchBarSkeleton /> */}
                </Suspense>
            </div>
            
            <div className="mt-5 grid min-w-0 grid-cols-1 items-start gap-5 lg:grid-cols-[14rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,1fr)] xl:gap-8">
                <Suspense fallback={<FilterSkeleton />}>
                    <FilterSection promise={filters}></FilterSection>
                </Suspense>
                
                <div className="min-w-0">
                    <div className="flex flex-col gap-2">                        
                        <div>
                            <Suspense fallback={<PillRow pillCount={4}></PillRow>}>
                                <ActiveFilterSection promise={filters}></ActiveFilterSection>
                                
                            </Suspense>
                        </div>
                    </div>
                    
                    <div>
                        <Suspense fallback={<ProductGridSkeleton />}>
                            <ProductSection searchParams={props.searchParams} ></ProductSection>
                        </Suspense>
                    </div>
                </div>

            </div>
        </div>
    </div>)
}

export async function FilterSection({promise}: {promise: Promise<FilterConfig[]>}){
    let filters: FilterConfig[] = await promise;
    return <Filter className="min-w-0 lg:sticky lg:top-20" filters= {filters}></Filter>
} 

export async function ProductSection({searchParams}: ProductUrlProps){
    const params = (await searchParams) ?? {};
    const products = await getProducts(params);
    return <ProductList productsResponse={products}></ProductList>
} 

export async function ActiveFilterSection({promise}: {promise: Promise<FilterConfig[]>}){
    let filters = await promise;

    return (<div className="flex min-w-0 flex-col items-start gap-2 sm:flex-row sm:items-center">
        <FilterPills filters={filters} 
        className="min-w-0 max-w-full flex-wrap items-center sm:flex-1"></FilterPills>
    </div>)
}
