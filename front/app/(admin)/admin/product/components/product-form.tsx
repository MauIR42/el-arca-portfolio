'use client';
import { BaseInput } from "@/app/components/form/base-input";
import { MultiImageInput } from "@/app/components/form/multi-image.input";
import { SelectInput } from "@/app/components/form/select-input";
import { SelectPillInput } from "@/app/components/form/select-pill-input";
import { SwitchCheck } from "@/app/components/form/switch-check";
import { TextAreaInput } from "@/app/components/form/text-area-input";
import { Category, Tag } from "@el-arca/shared/types/product";

export function ProductForm({categories, tags}:{categories: Category[], tags: Tag[]}){

    return ( <div className="bg-white py-2 rounded">
        <form className="px-4">
            <div className="flex mb-2">
                <div className="w-1/3 flex flex-col gap-2">
                    <BaseInput label="nombre" name="name"></BaseInput>
                    <BaseInput label="Precio base" name="basePrice" type="number"></BaseInput>
                    <BaseInput label="Cantidad minima" name="basePrice" type="number"></BaseInput>
                    <SelectPillInput data={tags} name="tags" label="Etiquetas" getLabel={(elem:Category)=> elem.name}></SelectPillInput>
                    
                </div>
                <div className="w-4/6">
                    <MultiImageInput originalImg={[]}></MultiImageInput>
                </div>
            </div>
            <div className="grid  grid-cols-2 gap-4 mb-2">
                <div className="flex gap-2 justify-between">
                    <SelectInput data={categories} name="category" label="Categoría" getLabel={(elem:Category)=> elem.name}></SelectInput>
                    <div className="flex  items-center gap-2 justify-center grow ">
                        <SwitchCheck label="Activo" name="active"></SwitchCheck>
                    </div>
                </div>
                
                <div className="grid grid-cols-4 gap-2">
                    <BaseInput type="number" label="Largo" name="width"></BaseInput>
                    <BaseInput type="number" label="Alto" name="height"></BaseInput>
                    <BaseInput type="number" label="Profundidad" name="depth"></BaseInput>
                    <SelectInput data={[{name:'cm', id:1}, {name:'m', id:2}]} name="unit" label="Unidad" getLabel={(elem:{id:number, name:string})=> elem.name}></SelectInput>
                </div>
            </div>
            <TextAreaInput label="Descripción" name="description" className="min-h-50"></TextAreaInput>


            


        </form>
    </div>)
}


