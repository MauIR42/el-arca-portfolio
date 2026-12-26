"use server";

import { CatalogMap, create, deleteE, patch, WritableCatalog } from "@/app/lib/common-api";
import { baseSchema } from "@el-arca/shared/schemas/common";
import { ActionState } from "@el-arca/shared/types/action";
import { refresh, updateTag } from "next/cache";
import z from "zod";

export async function sendForm<K extends WritableCatalog>(type:K,form: FormData): Promise<ActionState<CatalogMap[K]>>{
    const data = Object.fromEntries(form);

    const result = baseSchema.safeParse(data);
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