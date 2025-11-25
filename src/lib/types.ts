import { z } from "zod";

export const QuoteSchema = z.object({
  merchandiseType: z.string().min(1, "El tipo de mercancía es requerido"),
  weight: z.string().min(1, "El peso es requerido"),
  volume: z.string().min(1, "El volumen es requerido"),
  origin: z.string().min(1, "La ciudad de origen es requerida"),
  destination: z.string().min(1, "La ciudad de destino es requerida"),
  date: z.date({
    required_error: "La fecha es requerida.",
  }),
  name: z.string().min(1, "El nombre es requerido"),
  email: z.string().email("Email inválido"),
  phone: z.string().optional(),
});

export type QuoteFormValues = z.infer<typeof QuoteSchema>;
