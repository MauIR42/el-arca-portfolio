'use client';
import { BaseInput } from "@/app/components/form/base-input";
import { MultiImageInput, ProductImage } from "@/app/components/form/multi-image.input";
import { SelectInput } from "@/app/components/form/select-input";
import { SelectPillInput } from "@/app/components/form/select-pill-input";
import { SwitchCheck } from "@/app/components/form/switch-check";
import { TextAreaInput } from "@/app/components/form/text-area-input";
import { Category, Material, Product, Tag } from "@el-arca/shared/types/product";
import { useState } from "react";
import { SubmitEvent} from 'react';
import { sendProductForm } from "../../actions";
import { FieldErrors } from "@el-arca/shared/types/api";
import { uploadFile } from "@/app/lib/client-apis";
// import { uploadFile } from "@/app/lib/api-connection";

export function ProductForm({data, categories, tags, materials}:{data?:Product, categories: Category[], tags: Tag[], materials: Material[]}){
    let [images, setImages] = useState<ProductImage[]>(data?.images.map( img => {
        return {
            type: 'existing',
            image: img,
            id: img.id!
        }}) ?? []);
    const [errors, setErrors] = useState<FieldErrors>({});
    let [pills, setPills] = useState<Tag[]>(data?.tags ?? []);
    let [activeMaterials, setMaterials] = useState<Material[]>(data?.materials ?? []);
    async function handleSubmit(event: SubmitEvent<HTMLFormElement>){
        event.preventDefault();
        let form = new FormData(event.currentTarget);
        images.forEach( (img, index) => {
            form.append(`images`, JSON.stringify({
                name: img.image.name,
                width: img.image.width,
                height: img.image.height,
                size: img.image.size,
                order: index + 1,
                id: img.image.id
            }));
        })
        
        
        let product = await sendProductForm(form);
        console.log(product);
        if(product.status =='error' && product.errors){
            setErrors(product.errors)
            return;
        }

        let newImages = images.filter( img => img.type == 'new')

        if(product.status == 'success'){
            await Promise.all(product.data.images.map( (url, idx) => uploadFile(url,newImages[idx].file)))
        }




        // upload product
        // upload images
        // confirm upload
    }

    return ( 
    <div className="grow bg-white py-4 px-2 rounded">
        <form className="h-full justify-around flex flex-col px-4" onSubmit={handleSubmit}>
            <div className="flex items-stretch gap-4 mb-2">
                <div className="w-1/3 flex flex-col gap-2">
                    <BaseInput required={true}  label="id" name="id" defaultValue={data?.id} type="hidden"></BaseInput>
                    <BaseInput required={true} errors={errors?.["name"]} label="nombre" name="name" defaultValue={data?.name}></BaseInput>
                    <BaseInput required={true} errors={errors?.["basePrice"]} label="Precio base" name="basePrice" defaultValue={data?.basePrice} type="number"></BaseInput>
                    <BaseInput required={true} errors={errors?.["minimumQuantity"]} label="Cantidad minima" name="minimumQuantity" defaultValue={data?.minimumQuantity}  type="number"></BaseInput>
                    <div className="flex  items-center gap-2 ">
                        <SwitchCheck label="Activo" name="active" checked={data?.active}></SwitchCheck>
                    </div>
                    <SelectInput errors={errors?.["category"]} required={true} data={categories} name="category" selected={data?.category.id} label="Categoría" getLabel={(elem:Category)=> elem.name}></SelectInput>
                    <SelectPillInput errors={errors?.["materials"]} required={true} data={materials} pills={activeMaterials} setPills={setMaterials} name="materials"  label="Material" getLabel={(elem:Material)=> elem.name}></SelectPillInput>
                    <div className="grid grid-cols-2 gap-2">
                        <BaseInput errors={errors?.["width"]} required={true} defaultValue={data?.dimensions.width} type="number" label="Largo" name="width" placeholder="20 cm"></BaseInput>
                        <BaseInput errors={errors?.["height"]} required={true} defaultValue={data?.dimensions.height} type="number" label="Alto" name="height" placeholder="20 cm"></BaseInput>
                        <BaseInput errors={errors?.["depth"]} required={true} defaultValue={data?.dimensions.depth} type="number" label="Fondo" name="depth" placeholder="20 cm"></BaseInput>
                        <SelectInput errors={errors?.["unit"]} required={true} data={[{name:'cm', id:"cm"}, {name:'m', id:"m"}]} selected={data?.dimensions.unit ?? undefined} name="unit" label="Unidad" getLabel={(elem:{id:number | string, name:string})=> elem.name}></SelectInput>
                    </div>
                    <SelectPillInput data={tags} errors={errors?.["tags"]} name="tags" pills={pills} setPills={setPills} label="Etiquetas" getLabel={(elem:Category)=> elem.name}></SelectPillInput>
                </div>
                <div className="relative min-w-0 flex-1">
                    <div className="absolute inset-0">
                        <MultiImageInput errors={errors?.["images"]} images={images} onChange={setImages}></MultiImageInput>
                    </div>
                </div>
            </div>
            <TextAreaInput label="Descripción" name="description" className="grow h-full" defaultValue={data?.description}></TextAreaInput>
            <button type="submit" className="text-md mt-2 text-white bg-primary rounded w-40 m-auto"> Crear </button>
        </form>
    </div>)
}


