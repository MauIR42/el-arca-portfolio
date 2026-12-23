
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";


type actions = {
    edit: boolean,
    delete:boolean
}

export function ActionButtons({actions}: {actions: actions}){
    return (<>
    <div className="flex gap-5 justify-center">
        {actions.edit && <button><MdEdit className="text-yellow-400"></MdEdit></button>}
        {actions.delete && <button><MdDelete className="text-red-400"></MdDelete></button>}
    </div>
    </>)
}