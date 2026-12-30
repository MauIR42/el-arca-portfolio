'use client';

import { Category, Tag } from "@el-arca/shared/types/product";
import { TableColumn } from "../components/table";
import { ActionButtons } from "../components/table-actions";
import { handleDelete } from "../actions";
import { CategoryForm } from "../components/generic-form";

export const categoryColumns: TableColumn<Category>[] = [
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