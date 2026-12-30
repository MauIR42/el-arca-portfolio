import { FormComponentProps } from "@/app/types/component-prop";
import { ComponentType, Suspense } from "react";
import CatalogToolbar from "./catalog-tool-bar";
import { ActionButton } from "@/app/components/form/action-button";
import { IoIosAddCircle } from "react-icons/io";
import TableSkelleton from "@/app/components/skelletons/table-skelleton";
import Link from "next/link";

type ContainerProps<T> = {
    form?: ComponentType<FormComponentProps<T>>; 
    title: string, 
    children: React.ReactNode, 
    loading?:boolean
    link? : string
}

export default async function CatalogContainer<T>({loading = false,form, title, children, link}: ContainerProps<T>){
    
    return (    
    <div className="flex w-full min-w-0 flex-col gap-4 p-3 text-black sm:p-6 lg:p-10">
        <h1 className="text-xl font-bold">{title}</h1>
        <CatalogToolbar placeholder="Buscar etiqueta" loading={loading} >
            {form && <ActionButton formComponent={form} disabled={loading} className="flex gap-2 justify-center items-center text-gray-500">
                <>
                    <IoIosAddCircle className="text-primary h-8 w-8"> </IoIosAddCircle>
                    <span>Agregar </span>
                </>
            </ActionButton>}
            {link && 
                <Link href={link} className="flex gap-2 justify-center items-center text-gray-500 bg-white px-2 py-1 rounded-xl border-1 border-primary">
                    <IoIosAddCircle className="text-primary h-8 w-8"> </IoIosAddCircle>
                    <span className="bg-white">Agregar </span>
                </Link>
            }
            
        </CatalogToolbar>
        {children} 
    </div>)
}