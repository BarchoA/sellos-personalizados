import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "El correo es requerido")
    .email("Correo inválido"),
  password: z
    .string()
    .min(6, "La contraseña debe tener al menos 6 caracteres"),
});

export const registerSchema = z
  .object({
    full_name: z
      .string()
      .min(2, "Ingresá tu nombre completo")
      .max(80, "Nombre demasiado largo"),
    email: z
      .string()
      .min(1, "El correo es requerido")
      .email("Correo inválido"),
    phone: z
      .string()
      .min(7, "Teléfono inválido")
      .max(20, "Teléfono inválido"),
    password: z
      .string()
      .min(8, "Mínimo 8 caracteres")
      .regex(/[A-Z]/, "Debe incluir al menos una mayúscula")
      .regex(/[0-9]/, "Debe incluir al menos un número"),
    confirm_password: z.string(),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "Las contraseñas no coinciden",
    path: ["confirm_password"],
  });

export const recoverSchema = z.object({
  email: z
    .string()
    .min(1, "El correo es requerido")
    .email("Correo inválido"),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type RecoverInput = z.infer<typeof recoverSchema>;
