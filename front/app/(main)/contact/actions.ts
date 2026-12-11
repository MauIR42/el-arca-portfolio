"use server";

import type { OrderDraftItem } from "@/app/context/order-context";
import { sendContactEmail } from "@/app/lib/contact-api";
import * as z from 'zod';
const contactEmailBody = z.strictObject({
    name: z.string("El nombre es requerido"),
    email: z.email("Proporcionar un email valido"),
    phone: z.string().transform((value) => value.replace(/[\s.()-]/g, "")).pipe(z.string().regex(/^(?:\+?52)?\d{10}$/,  "Ingresa un número de 10 dígitos, con o sin +52.")),
    message: z.string("Envía un mensaje en el correo")
})
export type FormEmailBody = z.infer<typeof contactEmailBody>
export type ContactEmailBody = FormEmailBody & { products: number[] };

type ValidationResult =
    | { ok: true }
    | { ok: false; fieldErrors: Partial<Record<string, string[]>> };


export async function submitContactRequest(formData: FormData, items: number[]): Promise<ValidationResult> {
    let errors: Record<string,string> = {};
    let obj = {
        name : formData.get("name"),
        email : formData.get("email"),
        phone : formData.get("phone"),
        message : formData.get("message")
    }
    const result = contactEmailBody.safeParse(obj);
    console.log(result);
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
