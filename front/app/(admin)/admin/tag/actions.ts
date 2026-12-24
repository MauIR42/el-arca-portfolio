"use server"

import { createTag, patchTag } from "@/app/lib/tag-api";
import { baseSchema } from "@el-arca/shared/schemas/common";
import { ActionState } from "@el-arca/shared/types/action";
import { Tag } from "@el-arca/shared/types/product";
import { refresh, updateTag } from "next/cache";
import z from "zod";

export async function sendTag(form: FormData): Promise<ActionState<Tag>>{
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
        api = patchTag(id, parsed);
    else
        api = createTag(result.data)
    let apiResponse = await api
    if(apiResponse.success){
        refresh();
        updateTag("tags")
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