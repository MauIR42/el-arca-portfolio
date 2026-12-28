
import { DeleteForm } from "@/app/components/form/delete-form";
import { CatalogType, WritableCatalog } from "@/app/lib/common-api";
import { FormComponentProps } from "@/app/types/component-prop";
import { ActionState } from "@el-arca/shared/types/action";
import Link from "next/link";
import React, { useState } from "react";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";

type EditAction<T>  ={
    type: 'link',
    link: string
} |
{
    type: 'action',
    component: React.ComponentType<FormComponentProps<T>>

}

export type DeleteAction<T> = {
    table: string,
    title: (row: T) => string,
    action: (id:number) => Promise<ActionState<boolean>>;

};


type Actions<T> = {
    edit: EditAction<T>,
    delete: DeleteAction<T>
}

export function ActionButtons<T extends {id:number}>({actions, rowData}: {actions: Actions<T>, rowData:T}){
    const [isEdit, setEdit] = useState<boolean>(false);
    const [isDelete, setDelete] = useState<boolean>(false);
    const EditComponent = actions.edit.type == 'action' ? actions.edit.component : null;
    let deleteName = actions.delete.title(rowData);
    let table = actions.delete.table;
    let action = actions.delete.action;
    return (<>
    <div className="flex gap-5 justify-center">
        {actions.edit.type == 'action' ? <button onClick={()=> setEdit(!isEdit)}><MdEdit className="text-yellow-400"></MdEdit></button> :
        <Link href={actions.edit.link}><MdEdit className="text-yellow-400"></MdEdit></Link>}
        {actions.delete && <button onClick={()=> setDelete(!isDelete)}><MdDelete className="text-red-400"></MdDelete></button>}
    </div>
    {EditComponent && isEdit && <EditComponent data={rowData} onClose={()=> setEdit(!isEdit)}></EditComponent>}
    {isDelete && <DeleteForm onClose={()=>{setDelete(false)}} table={table} title={deleteName} action={()=>actions.delete.action(rowData.id)}></DeleteForm>}
    </>)
}