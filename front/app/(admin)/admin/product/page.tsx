import TableSkelleton from "@/app/components/skelletons/table-skelleton";
import { Suspense } from "react";
import CatalogToolbar from "../components/catalog-tool-bar";
import { IoIosAddCircle } from "react-icons/io";
import { getPaging } from "@/app/lib/common-api";
import Link from "next/link";
import CatalogContainer from "../components/catalog-container";
import CatalogTable from "../components/catalog-table";

export type UrlProps = {
  searchParams?: Record<string, string | string[] | undefined>;
}

export async function  ProductCatalogLoader({props}: {props:UrlProps}){
    let propD = await props.searchParams;
    let data = await getPaging("product",propD);
    return (<CatalogContainer title="Categorias" link="/admin/product/new">
                    <CatalogTable catalog='product' paginationData={data}/>
            </CatalogContainer>)
}

export default async function ProductCatalog(props:UrlProps){
    
    return (
        <Suspense fallback={
            <CatalogContainer title="Cargando..." loading={true}>
                <TableSkelleton rows={10} columns={3} />
            </CatalogContainer>
        }>
            <ProductCatalogLoader props={props}></ProductCatalogLoader>
        </Suspense>
    )

}