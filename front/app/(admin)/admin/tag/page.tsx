import TableSkelleton from "@/app/components/skelletons/table-skelleton";
import TagTable from "./components/tag-table";
import { Suspense } from "react";
import CatalogToolbar from "../components/catalog-tool-bar";
import { ActionButton } from "@/app/components/form/action-button";
import { IoIosAddCircle } from "react-icons/io";
import { getPaging } from "@/app/lib/common-api";
import { TagForm } from "../components/generic-form";

export type UrlProps = {
  searchParams?: Record<string, string | string[] | undefined>;
}

export async function  TagCatalogLoader({props}: {props:UrlProps}){
    let propD = await props.searchParams;
    let data = await getPaging("tag", propD);
    return (<>
        <CatalogToolbar placeholder="Buscar etiqueta" >
            <ActionButton formComponent={TagForm} className="flex gap-2 justify-center items-center text-gray-500 bg-white px-2 py-1 rounded-xl border-1 border-primary">
                <>
                    <IoIosAddCircle className="text-primary h-8 w-8"> </IoIosAddCircle>
                    <span className="bg-white">Agregar </span>
                </>
            </ActionButton>
        </CatalogToolbar>
        <TagTable paginationData={data}/>
    </>)
}

export default async function TagCatalog(props:UrlProps){
    
    return (    
    <div className="flex w-full min-w-0 flex-col gap-4 p-3 text-black sm:p-6 lg:p-10">
        <h1 className="text-xl font-bold">Etiquetas</h1>
        <Suspense fallback={
            <>
                <CatalogToolbar placeholder="Buscar etiqueta" loading >
                    <ActionButton formComponent={TagForm} disabled={true} className="flex gap-2 justify-center items-center text-gray-500">
                        <>
                            <IoIosAddCircle className="text-primary h-8 w-8"> </IoIosAddCircle>
                            <span>Agregar </span>
                        </>
                    </ActionButton>
                </CatalogToolbar>
                    
                <TableSkelleton rows={10} columns={3} />
            </>
            }>
            <TagCatalogLoader props={props}></TagCatalogLoader>
        </Suspense>
    </div>)

}


