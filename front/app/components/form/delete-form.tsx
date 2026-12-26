import { DeleteAction } from "@/app/(admin)/admin/components/table-actions";
import { Modal } from "../ui/modal";
import { SubmitEvent } from "react";
import { ActionState } from "@el-arca/shared/types/action";

type DeleteData = {
    onClose: () => void
    title: string
    table: string,
    action: () => Promise<ActionState<boolean>>;
}

export function DeleteForm({onClose, table, title, action}: DeleteData){
    async function onSubmit(){
            // let id = data.id;
            const response = await action();
            if(response.status =='success'){
                onClose();
                return
            }
        }
    return (<Modal onClose={onClose}>
        <div className="bg-white rounded px-12 py-8">
            <h1 className="text-xl text-black font-bold mb-6">Eliminar registro</h1>
            <p>Estás por eliminar el registro <strong>{title}</strong> del catálogo <strong>{table}</strong></p>
            <p>¿Deseas continuar?</p>
            <div className="flex justify-around mt-5">
                <button type="button" className="bg-primary px-2 rounded border-1 border-primary hover:bg-white hover:text-primary text-white" onClick={()=>{onClose()}}>Cancelar</button>
                <button type="button" onClick={()=>onSubmit()} className="bg-primary px-2 rounded border-1 border-primary hover:bg-white hover:text-primary text-white">Eliminar</button>
            </div>
        </div>
    </Modal>)
}