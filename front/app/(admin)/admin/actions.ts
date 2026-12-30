"use server";

import { CatalogMap, CatalogMutationMap, create, deleteE, patch, WritableCatalog } from "@/app/lib/common-api";
import { baseSchema, BasicSchema, catalogSchema } from "@el-arca/shared/schemas/common";
import { productSchema } from "@el-arca/shared/schemas/product";
import { ActionState } from "@el-arca/shared/types/action";
import { Product, ProductResponse } from "@el-arca/shared/types/product";
import { refresh, updateTag } from "next/cache";
import z from "zod";

const catalogSchemas : Record<WritableCatalog,z.ZodType<BasicSchema>> = {
    'category': catalogSchema,
    'tag': catalogSchema,
    'product': productSchema,
    'material': baseSchema
}

export async function sendProductForm(form: FormData): Promise<ActionState<ProductResponse>>{
    console.log(form.getAll("materials"))
    console.log(form.getAll("tags"))
    const data = {
    ...Object.fromEntries(form),
        tags: form.getAll("tags").map(Number),
        images: form.getAll("images").map(
            image => JSON.parse(String(image))
        ),
        materials: form.getAll("materials").map(Number)
    };
    console.log(data);

    return submitCatalogForm("product",data,productSchema)
}


export async function sendForm<K extends WritableCatalog>(type:K,form: FormData): Promise<ActionState<CatalogMutationMap[K]>>{
    const data = Object.fromEntries(form);
    console.log(data);
    const schema = catalogSchemas[type];
    return submitCatalogForm(type,data,schema)
}

async function submitCatalogForm<K extends WritableCatalog>(type:K,data:unknown, schema: z.ZodType<BasicSchema>): Promise<ActionState<CatalogMutationMap[K]>>{
    const result = schema.safeParse(data);
    let parsed = result.data!;
    let id = parsed?.id;    
    delete parsed?.id;
    if(!result.success){
        return {
            status: "error",
            message: "Error al validar",
            errors: z.flattenError(result.error).fieldErrors ?? {}
        };
    }
    let api = null;
    console.log("enviando: ", parsed);
    if(id)
        api = patch(type,id, parsed);
    else
        api = create(type,result.data)
    let apiResponse = await api
    if(apiResponse.success){
        refresh();
        updateTag(type)
        return {
            status: "success",
            data: apiResponse.data,
            message: apiResponse.message
        }
    }
    return {
        status: "error",
        message: apiResponse.message,
        errors: apiResponse.errors
    }
}

export async function handleDelete<K extends WritableCatalog>(type:K,id: number): Promise<ActionState<boolean>> {
    let response = await deleteE(type,id);
    if(response.success){
        refresh();
        updateTag(type)
        return {
            status: "success",
            data: response.data,
            message: response.message
        }
    }
    return {
        status: "error",
        message: response.message,
        errors: response.errors
    }

}