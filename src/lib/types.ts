import { z } from "zod";

export const QuoteSchema = z.object({
  merchandiseType: z.string().min(1, "El tipus de mercaderia és requerit"),
  weight: z.string().min(1, "El pes és requerit"),
  volume: z.string().min(1, "El volum és requerit"),
  origin: z.string().min(1, "La ciutat d'origen és requerida"),
  destination: z.string().min(1, "La ciutat de destí és requerida"),
  date: z.date({
    required_error: "La data és requerida.",
  }),
  name: z.string().min(1, "El nom és requerit"),
  email: z.string().email("Correu electrònic invàlid"),
  phone: z.string().optional(),
});

export type QuoteFormValues = z.infer<typeof QuoteSchema>;
