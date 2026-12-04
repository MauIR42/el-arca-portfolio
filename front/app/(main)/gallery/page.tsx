

import { Suspense } from "react";
import Filter, { FilterPills } from "../../components/gallery/filter";
import Search from "../../components/gallery/search-bar";
import ProductList from "../../components/gallery/productList";
import type { Product } from "../../types/product";
import { FilterConfig } from "@/app/types/filter";
import { filterPromise } from "@/app/mocks/filter";
import { productsPromie } from "@/app/mocks/products";



type Props = {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}


export default function Home(props: Props) {
    // let activeFilters: any = [];
    // const searchParams = await props.searchParams;
    // console.log(searchParams);
    let products: Promise<Product[]> = productsPromie;
    let filters: Promise<FilterConfig[]> =  filterPromise;
    // let filteredProducts: Product[] = products;
    return (<div className=" min-h-screen bg-gradient-to-br from-[#FFF5F7] via-[#FFF8E7] to-[#F0F4FF] text-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
                <h1 className="text-4xl font-bold mb-2 ">Galería de productos</h1>
                <p className="text-lg text-gray-600">Busca entre nuestro catálogo de productos, agrega productos para crear una orden <br></br>
                    y ¡Empieza a explorar la personalización y futura entrega de tu pedido!
                </p>
            </div>
            <div className="max-w-2xl mx-auto mt-8">
                <Suspense fallback={<div>Cargando búsqueda...</div>}>
                    <Search placeholder="Buscar productos por nombre..." ></Search>
                </Suspense>
            </div>
            
            <div className="lg:grid lg:grid-cols-4 lg:gap-8 gap-2 mt-5">
                <Suspense fallback={<div>Cargando filtros...</div>}>
                    <FilterSection promise={filters}></FilterSection>
                </Suspense>
                
                <div className="lg:col-span-3  min-w-0">
                    <div className="flex flex-col gap-2">                        
                        <div>
                            <Suspense fallback={<div>Cargando productos...</div>}>
                                <ActiveFilterSection promise={filters}></ActiveFilterSection>
                            </Suspense>
                        </div>
                    </div>
                    
                    <div>
                        <Suspense fallback={<div>Cargando productos...</div>}>
                            <ProductSection promise={products} ></ProductSection>
                        </Suspense>
                    </div>
                </div>

            </div>
        </div>
    </div>)
}

export async function FilterSection({promise}: {promise: Promise<FilterConfig[]>}){
    let filters: FilterConfig[] = await promise;
    return <Filter className="lg:col-span-1 mb-8 lg:mb-0 hidden lg:block" filters= {filters}></Filter>
} 

export async function ProductSection({promise}: {promise: Promise<Product[]>}){
    let products: Product[] = await promise;
    return <ProductList products={products}></ProductList>
} 

export async function ActiveFilterSection({promise}: {promise: Promise<FilterConfig[]>}){
    let filters = await promise;

    return (<div className="flex min-w-0 items-center gap-2 ">
        <FilterPills filters={filters} 
        className="min-w-0 flex-1 overflow-x-auto min-h-10 items-center"></FilterPills>
    </div>)
}