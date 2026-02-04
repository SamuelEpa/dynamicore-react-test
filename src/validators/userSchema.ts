import * as z from "zod";

export const userSchema = z.object({
  name: z.string().min(2, { message: "El nombre debe tener al menos 2 caracteres" }),
  email: z.string().email({ message: "Introduce un email válido" }),
});

export type UserFormData = z.infer<typeof userSchema>;
