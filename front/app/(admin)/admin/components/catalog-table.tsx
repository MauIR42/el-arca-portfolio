'use client';

import { PagginationResponse } from "@el-arca/shared/types/common";
import Pagination from "@/app/(main)/gallery/components/paggination";
import Table, { TableColumn } from "./table";
import { tagColumns } from "../tag/config";
import { categoryColumns } from "../category/config";
import { ProductColumns } from "../product/config";
import type { CatalogMap } from "@/app/lib/common-api";
import { materialColumns } from "../material/config";

type CatalogColumns = {
    [K in keyof CatalogMap]: TableColumn<CatalogMap[K]>[];
};
const catalogColumns: CatalogColumns = {
    'tag': tagColumns,
    'category': categoryColumns,
    'product': ProductColumns,
    'material': materialColumns
}

type Props<K extends keyof CatalogMap> = {
    catalog: K;
    paginationData?: PagginationResponse<CatalogMap[K]>;
};

export default function CatalogTable<T extends keyof CatalogMap>({catalog,paginationData}:Props<T>){
    
    const data = paginationData?.items ?? [];
    
    return (<div>
        {/* <Table data={[]} columns={columns}></Table> */}
        <Table columns={catalogColumns[catalog]} data={data} keyTable="tag-table"></Table>
        {paginationData && <Pagination totalPages={paginationData.pagination.totalPages}></Pagination>}
    </div>)
}