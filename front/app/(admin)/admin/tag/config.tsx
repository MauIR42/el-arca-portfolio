import { Tag } from "@el-arca/shared/types/product";
import { TableColumn } from "../components/table";
import { ActionButtons } from "../components/table-actions";
import { handleDelete } from "../actions";
import { TagForm } from "../components/generic-form";

export const tagColumns: TableColumn<Tag>[] = [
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
            <ActionButtons<Tag> actions={{
                delete: {'table':'Etiquetas', 'title': (row: Tag)=> row.name, action:  (id) => handleDelete("tag", id)}, 
                edit: {type:'action', component: TagForm}}} rowData={row.original}></ActionButtons>
        ),
        enableSorting: false,
    }]