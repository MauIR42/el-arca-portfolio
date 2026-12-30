'use client'

import { SwitchCheck } from "@/app/components/form/switch-check";
import { Modal } from "@/app/components/ui/modal";
import { SubmitEvent} from 'react';
import { sendForm } from "../actions";
import { BaseCatalog } from "@el-arca/shared/types/common";
import { FormComponentProps } from "@/app/types/component-prop";
import { Category, Tag } from "@el-arca/shared/types/product";
import { CatalogMap, WritableCatalog } from "@/app/lib/common-api";

export function TagForm(props: FormComponentProps<Tag>) {
    return <GenericForm catalog="tag" {...props} />;
}

export function CategoryForm(props: FormComponentProps<Category>) {
    return <GenericForm catalog="category" {...props} />;
}

export function MaterialForm(props: FormComponentProps<Category>) {
    return <GenericForm catalog="material" hasSlug={false} {...props} />;
}

export function GenericForm({catalog, data, onClose, hasSlug = false }: {catalog: WritableCatalog,data?: BaseCatalog, onClose: (()=>void), hasSlug?:boolean}){
    let action : 'edit' | 'create'  = data ? 'edit' : 'create';
    let actionProps = {
        edit: {
            title: "Editar datos",
            submit: "Editar"
        },
        create: {
            title: "Nuevo registro",
            submit: "Crear"
        }
    }
    let props = actionProps[action];
    async function onSubmit(event: SubmitEvent<HTMLFormElement>){
        event.preventDefault();
        let form = new FormData(event.currentTarget);
        const response = await sendForm(catalog,form);
        if(response.status =='success'){
            onClose();
            return
        }
        console.log(response);
    }
    
    return ( <>
        <Modal onClose={onClose}>
            <div className="bg-white rounded px-12 py-8">
                <h1 className="text-xl text-black font-bold mb-6">{props.title}</h1>
                <form className="flex flex-col gap-4 max-w-700" onSubmit={onSubmit}>
                    <input
                    type="hidden"
                    name="id"
                    value={data?.id ?? ''}
                    className="w-full pl-10 pr-4 py-3 
                    border-2 border-gray-200 rounded-xl 
                    focus:border-[#D4516A] focus:outline-none transition-colors"
                    />
                    <div className="flex justify-center items-center gap-2">
                        <label htmlFor="name" className="w-24 inline-block text-gray-700 text-sm">Nombre:</label>
                        <input
                        name="name"
                        defaultValue={data?.name ?? '' }
                        className="w-full px-2 py-2 
                        border-2 border-gray-200 rounded-xl 
                        focus:border-[#D4516A] focus:outline-none transition-colors"
                        />
                    </div>
                    
                    {hasSlug && <div className="flex justify-center items-center gap-2">
                        <label htmlFor="slug" className="w-24   text-gray-700 text-sm">Nombre (url):</label>
                        <input
                        name="slug"
                        defaultValue={data?.slug ?? ''}
                        className="w-full px-2 py-2 
                        border-2 border-gray-200 rounded-xl 
                        focus:border-[#D4516A] focus:outline-none transition-colors"
                        />
                    </div> }
                    <div className="flex  items-center gap-2">
                        <SwitchCheck label="Activo" name="active"></SwitchCheck>
                    </div>
                    <div className="flex justify-around">
                        <button type="button" className="bg-primary px-2 rounded border-1 border-primary hover:bg-white hover:text-primary text-white" onClick={()=>{onClose()}}>Cancelar</button>
                        <button type="submit" className="bg-primary px-2 rounded border-1 border-primary hover:bg-white hover:text-primary text-white">{props.submit}</button>
                    </div>
                </form>
            </div>

        </Modal>
    </>)
}