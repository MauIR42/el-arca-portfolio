
import * as z from 'zod';
import { idSchema } from './common.schemas';

const contactFormSchema = z.strictObject({
    name: z.string("El nombre es requerido"),
    email: z.email("Proporcionar un email valido").lowercase(),
    phone: z.string().transform((value) => value.replace(/[\s.()-]/g, "")).pipe(z.string().regex(/^(?:\+?52)?\d{10}$/,  "Ingresa un número de 10 dígitos, con o sin +52.")),
    message: z.string("Envía un mensaje en el correo")
})
// export type FormEmailBody = z.infer<typeof contactEmailBody>
// export type ContactEmailBody = FormEmailBody & { products: number[] };
export const contactOrderSchema = contactFormSchema.extend({
  products: z.array(idSchema),
});

export type ContactForm = z.infer<typeof contactFormSchema>;

export type ContactOrder = z.infer<typeof contactOrderSchema>;
