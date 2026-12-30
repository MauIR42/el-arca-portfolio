'use client';

import { Material} from "@el-arca/shared/types/product";
import { TableColumn } from "../components/table";
import { ActionButtons } from "../components/table-actions";
import { handleDelete } from "../actions";
import { CategoryForm, MaterialForm } from "../components/generic-form";

export const materialColumns: TableColumn<Material>[] = [
{
    accessorKey: 'name',
    header: 'Nombre',
    enableSorting: true
},{
        id: 'actions',
        header: "Acciones",
        cell: ({row}) => (
            <ActionButtons<Material> actions={{delete: {'table':'Materiales', 'title': (row: Material)=> row.name, action: (id) => handleDelete("material", id) }, edit: {type:'action', component: MaterialForm}}} rowData={row.original}></ActionButtons>
        ),
        enableSorting: false,
}]