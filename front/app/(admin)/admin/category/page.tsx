import TableSkelleton from "@/app/components/skelletons/table-skelleton";
import { Suspense } from "react";
import CatalogToolbar from "../components/catalog-tool-bar";
import CategoryTable from "./components/category-table";
import { getPagingCategory } from "@/app/lib/category-api";

export type UrlProps = {
  searchParams?: Record<string, string | string[] | undefined>;
}

export async function  CategoryCatalogLoader({props}: {props:UrlProps}){
    console.log(props)
    let propD = await props.searchParams;
    let data = await getPagingCategory(propD);
    console.log("data: ", data);
    return (<>
        <CatalogToolbar placeholder="Buscar etiqueta" action={<button > Agregar</button>} />
        <CategoryTable paginationData={data}/>
    </>)
}

export default async function CategoryCatalog(props:UrlProps){
    
    return (    
    <div className="flex w-full min-w-0 flex-col gap-4 p-3 text-black sm:p-6 lg:p-10">
        <h1 className="text-xl font-bold">Etiquetas</h1>
        <Suspense fallback={
            <>
                <CatalogToolbar placeholder="Buscar etiqueta" loading action={<button disabled> Agregar</button>} />
                <TableSkelleton rows={10} columns={3} />
            </>
            }>
            <CategoryCatalogLoader props={props}></CategoryCatalogLoader>
        </Suspense>
    </div>)

}


