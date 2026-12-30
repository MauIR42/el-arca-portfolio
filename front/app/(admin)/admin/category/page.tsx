import TableSkelleton from "@/app/components/skelletons/table-skelleton";
import { Suspense } from "react";
import { getPaging } from "@/app/lib/common-api";
import { CategoryForm } from "../components/generic-form";
import CatalogContainer from "../components/catalog-container";
import CatalogTable from "../components/catalog-table";

export type UrlProps = {
  searchParams?: Record<string, string | string[] | undefined>;
}

export async function  CategoryCatalogLoader({props}: {props:UrlProps}){
    let propD = await props.searchParams;
    let data = await getPaging("category",propD);
    console.log("data: ", data);
    return (
        <CatalogContainer title="Categorias" form={CategoryForm}>
                <CatalogTable catalog='category' paginationData={data}/>
        </CatalogContainer>)
}

export default async function CategoryCatalog(props:UrlProps){
    
    return (
        <Suspense fallback={
            <CatalogContainer title="Cargando..." form={CategoryForm} loading={true}>
                <TableSkelleton rows={10} columns={3} />
            </CatalogContainer>
        }>
            <CategoryCatalogLoader props={props}></CategoryCatalogLoader>
        </Suspense>
    )

}


