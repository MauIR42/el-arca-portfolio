import TableSkelleton from "@/app/components/skelletons/table-skelleton";
import TagFilters from "./components/tag-filters";
import TagTable from "./components/tag-table";
import { Suspense } from "react";
import CatalogToolbar from "../components/catalog-tool-bar";
import { getPagingTags } from "@/app/lib/tag-api";
import { IoIosAddCircle } from "react-icons/io";
import { TagForm } from "./components/tag-form";

export type UrlProps = {
  searchParams?: Record<string, string | string[] | undefined>;
}

export async function  TagCatalogLoader({props}: {props:UrlProps}){
    console.log(props)
    let propD = await props.searchParams;
    let data = await getPagingTags(propD);
    console.log("data: ", data);
    return (<>
        <CatalogToolbar placeholder="Buscar etiqueta" formComponent={TagForm} />
        <TagTable paginationData={data}/>
    </>)
}

export default async function TagCatalog(props:UrlProps){
    
    return (    
    <div className="flex w-full min-w-0 flex-col gap-4 p-3 text-black sm:p-6 lg:p-10">
        <h1 className="text-xl font-bold">Etiquetas</h1>
        <Suspense fallback={
            <>
                <CatalogToolbar placeholder="Buscar etiqueta" loading />
                <TableSkelleton rows={10} columns={3} />
            </>
            }>
            <TagCatalogLoader props={props}></TagCatalogLoader>
        </Suspense>
    </div>)

}


