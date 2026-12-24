'use client';
import Search from "@/app/(main)/gallery/components/search-bar";
import SearchBarSkeleton from "@/app/components/skelletons/search-bar";
import { FormComponentProps } from "@/app/types/component-prop";
import { ReactNode, useState } from "react";
import { IoIosAddCircle } from "react-icons/io";


export  function CreateButton({children,disabled}: {children: ReactNode, disabled:boolean}){
    return (<button disabled={disabled}>{children}</button>);
}


export default function CatalogToolbar<T>({loading=false, placeholder, formComponent}:{loading?:boolean, 
  placeholder:string, formComponent?: React.ComponentType<FormComponentProps<T>>}){
    const EditComponent = formComponent
    const [isCreate, setCreate] = useState<boolean>(false);
    return (
    <div className="flex items-center justify-between gap-4">
      {loading
        ? <SearchBarSkeleton />
        : <Search placeholder={placeholder} />
      }

      <button onClick={()=>setCreate(true)} className="flex gap-2 justify-center items-center text-gray-500"><IoIosAddCircle className="text-primary h-8 w-8"> </IoIosAddCircle> Agregar</button>

      {EditComponent && isCreate && <EditComponent  onClose={()=> setCreate(!isCreate)}></EditComponent>}
    </div>
  );    

}