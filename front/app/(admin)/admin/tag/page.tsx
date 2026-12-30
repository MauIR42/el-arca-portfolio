import { getPaging } from "@/app/lib/common-api";
import { TagForm } from "../components/generic-form";
import CatalogContainer from "../components/catalog-container";
import { Suspense } from "react";
import TableSkelleton from "@/app/components/skelletons/table-skelleton";
import CatalogTable from "../components/catalog-table";
import { tagColumns } from "./config";

export type UrlProps = {
  searchParams?: Record<string, string | string[] | undefined>;
}

export async function  TagCatalogLoader({props}: {props:UrlProps}){
    let propD = await props.searchParams;
    let data = await getPaging("tag", propD);
    return (
        <CatalogContainer title="Etiquetas" form={TagForm}>
                <CatalogTable catalog='tag' paginationData={data}/>
        </CatalogContainer>)
}

export default async function TagCatalog(props:UrlProps){
    
    return (
        <Suspense fallback={
            <CatalogContainer title="Etiquetas" form={TagForm} loading={true}>
                <TableSkelleton rows={10} columns={3} />
            </CatalogContainer>
        }>
            <TagCatalogLoader props={props}></TagCatalogLoader>
        </Suspense>
    )
}


