'use client';

import { Tag } from "@el-arca/shared/types/product";
import Table, { TableColumn } from "../../components/table";
import { ColumnDef, TableFeatures } from "@tanstack/react-table";
import { PagginationResponse } from "@el-arca/shared/types/common";
import Pagination from "@/app/(main)/gallery/components/paggination";
import { ActionButtons } from "../../components/table-actions";
import { handleDelete } from "../../actions";
import { CategoryForm } from "../../components/generic-form";
// import { TagForm } from "../../tag/components/tag-form";

export default function CategoryTable({paginationData}:{paginationData: PagginationResponse<Tag>|undefined}){

    const columns: TableColumn<Tag>[] = [
    // {
    //     accessorKey: 'id',
    //     header: 'Id',
    //     enableSorting: true
    // },
    {
        accessorKey: 'name',
        header: 'Nombre',
        enableSorting: true
    },
    {
        accessorKey: 'slug', 
        header: 'Nombre Url',
        enableSorting: true
        
    },{
            id: 'actions',
            header: "Acciones",
            cell: ({row}) => (
                <ActionButtons<Tag> actions={{delete: {'table':'Categorias', 'title': (row: Tag)=> row.name, action: (id) => handleDelete("category", id) }, edit: {type:'action', component: CategoryForm}}} rowData={row.original}></ActionButtons>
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