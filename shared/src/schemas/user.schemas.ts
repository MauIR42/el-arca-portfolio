import { z } from "zod";

export const createUserSchema = z.strictObject({
  email: z.email("Correo electrónico inválido").lowercase(),
  password: z.string().min(8, "Mínimo 8 caracteres"),
  name: z.string().trim().min(1, "El nombre es requerido"),
  phone: z.string().trim().min(1, "El teléfono es requerido"),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;

export const signupSchema = createUserSchema
  .extend({
    confirmPassword: z.string(),
  })
  .refine(
    data => data.password === data.confirmPassword,
    {
      message: "Las contraseñas no coinciden",
      path: ["confirmPassword"],
    }
  );

export type SignupInput = z.infer<typeof signupSchema>;