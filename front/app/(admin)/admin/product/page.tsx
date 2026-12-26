import TableSkelleton from "@/app/components/skelletons/table-skelleton";
import { Suspense } from "react";
import CatalogToolbar from "../components/catalog-tool-bar";
// import CategoryTable from "./components/category-table";
import { ActionButton } from "@/app/components/form/action-button";
import { IoIosAddCircle } from "react-icons/io";
import { getPaging } from "@/app/lib/common-api";
import { CategoryForm } from "../components/generic-form";
import ProductTable from "./components/product-table";
import Link from "next/link";

export type UrlProps = {
  searchParams?: Record<string, string | string[] | undefined>;
}

export async function  CategoryCatalogLoader({props}: {props:UrlProps}){
    console.log(props)
    let propD = await props.searchParams;
    let data = await getPaging("product",propD);
    return (<>
        <CatalogToolbar placeholder="Buscar etiqueta">
            <Link href={"product/new"} className="flex gap-2 justify-center items-center text-gray-500 bg-white px-2 py-1 rounded-xl border-1 border-primary">
                <IoIosAddCircle className="text-primary h-8 w-8"> </IoIosAddCircle>
                <span className="bg-white">Agregar </span>
            </Link>
        </CatalogToolbar>
        <ProductTable paginationData={data}/>
    </>)
}

export default async function CategoryCatalog(props:UrlProps){
    
    return (    
    <div className="flex w-full min-w-0 flex-col gap-4 p-3 text-black sm:p-6 lg:p-10">
        <h1 className="text-xl font-bold">Etiquetas</h1>
        <Suspense fallback={
            <>
                <CatalogToolbar placeholder="Buscar etiqueta" loading  >
                    {/* <ActionButton formComponent={CategoryForm} className="flex gap-2 justify-center items-center text-gray-500 bg-white px-2 py-1 rounded-xl border-1 border-primary">
                        <>
                            <IoIosAddCircle className="text-primary h-8 w-8"> </IoIosAddCircle>
                            <span className="bg-white">Agregar </span>
                        </>
                    </ActionButton> */}
                    <Link href={"admin/product/new"} className="flex gap-2 justify-center items-center text-gray-500 bg-white px-2 py-1 rounded-xl border-1 border-primary">
                        <IoIosAddCircle className="text-primary h-8 w-8"> </IoIosAddCircle>
                        <span className="bg-white">Agregar </span>
                    </Link>
                </CatalogToolbar>
                <TableSkelleton rows={10} columns={3} />
            </>
            }>
            <CategoryCatalogLoader props={props}></CategoryCatalogLoader>
        </Suspense>
    </div>)

}