
import Link from "next/link";
import React, { useState } from "react";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";

export type EditComponentProps<T> = {
  data: T;
  onClose: () => void;
};

type EditAction<T>  ={
    type: 'link',
    link: string
} |
{
    type: 'action',
    component: React.ComponentType<EditComponentProps<T>>

}


type Actions<T> = {
    edit: EditAction<T>,
    delete:boolean
}

export function ActionButtons<T>({actions, rowData}: {actions: Actions<T>, rowData:T}){
    const [isEdit, setEdit] = useState<boolean>(false);
    const EditComponent = actions.edit.type == 'action' ? actions.edit.component : null;
    return (<>
    <div className="flex gap-5 justify-center">
        {actions.edit.type == 'action' ? <button onClick={()=> setEdit(!isEdit)}><MdEdit className="text-yellow-400"></MdEdit></button> :
        <Link href={actions.edit.link}></Link>}
        {actions.delete && <button><MdDelete className="text-red-400"></MdDelete></button>}
    </div>
    {EditComponent && isEdit && <EditComponent data={rowData} onClose={()=> setEdit(!isEdit)}></EditComponent>}
    </>)
}