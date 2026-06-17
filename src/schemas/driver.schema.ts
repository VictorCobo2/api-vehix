import { z } from "zod";

export const createDriverSchema = z.object({
  name: z
    .string()
    .min(2, "El nombre debe tener al menos 2 caracteres.")
    .max(100, "El nombre debe tener un máximo de 100 caracteres."),

  documentNumber: z
    .string()
    .min(5, "El número de documento debe tener al menos 5 caracteres.")
    .max(20, "El número de documento debe tener un máximo de 20 caracteres."),

  city: z
    .string()
    .min(2, "La ciudad debe tener al menos 2 caracteres.")
    .max(100, "La ciudad debe tener un máximo de 100 caracteres.")
});