import { z } from "zod";

export const createTripSchema = z.object({
  driverId: z
    .number()
    .int("El ID del conductor debe ser un número entero.")
    .positive("El ID del conductor debe ser mayor que cero."),

  origin: z
    .string()
    .min(2, "El origen debe tener al menos 2 caracteres")
    .max(100, "El origen debe tener un máximo de 100 caracteres."),

  destination: z
    .string()
    .min(2, "El destino debe tener al menos 2 caracteres.")
    .max(100, "El destino debe tener un máximo de 100 caracteres."),

  freightValue: z
    .number()
    .positive("El valor del flete debe ser mayor que cero."),

  completedOnTime: z.boolean()
});