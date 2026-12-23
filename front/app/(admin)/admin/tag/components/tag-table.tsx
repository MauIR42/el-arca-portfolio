"use client";
import { Tag } from "@el-arca/shared/types/product";
import Table, { TableColumn } from "../../components/table";
import { ColumnDef, TableFeatures } from "@tanstack/react-table";
import { PagginationResponse } from "@el-arca/shared/types/common";
import Pagination from "@/app/(main)/gallery/components/paggination";
import { ActionButtons } from "../../components/table-actions";

export default function TagTable({paginationData}:{paginationData: PagginationResponse<Tag>|undefined}){
    
    const columns: TableColumn<Tag>[] = [
    {
        accessorKey: 'id',
        header: 'Id',
        enableSorting: true
    },
    {
        accessorKey: 'name',
        header: 'Nombre',
        enableSorting: true
    },
    {
        accessorKey: 'slug', 
        header: 'Nombre Url',
        enableSorting: true,
        
    },{
        id: 'actions',
        header: "Acciones",
        cell: ({row}) => (
            <ActionButtons actions={{delete: true, edit: true}}></ActionButtons>
        ),
        enableSorting: false,
    }]

    const data: Tag[] = paginationData?.items ?? [];

    return (<div>
        {/* <Table data={[]} columns={columns}></Table> */}
        <Table columns={columns} data={data} keyTable="tag-table"></Table>
        {paginationData && <Pagination totalPages={paginationData.pagination.totalPages}></Pagination>}
    </div>)
}