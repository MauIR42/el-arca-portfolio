"use server";
import * as z from "zod";
import { sendContactEmail } from "@/app/lib/contact-api";
import {
  contactOrderSchema,
} from "@el-arca/shared/schemas/contact";

import {
  type ValidationResult
} from "@el-arca/shared/schemas/common";

export async function submitContactRequest(formData: FormData, items: number[]): Promise<ValidationResult> {
    let obj = {
        name : formData.get("name"),
        email : formData.get("email"),
        phone : formData.get("phone"),
        message : formData.get("message"),
        products: items
    }
    const result = contactOrderSchema.safeParse(obj);
    console.log(result);
    console.log(obj);
    if (!result.success) {
        return {
            ok: false,
            fieldErrors: z.flattenError(result.error).fieldErrors,
        };
    }

    await sendContactEmail({
        ...result.data,
        products: items,
    });

    return { ok: true}
}
