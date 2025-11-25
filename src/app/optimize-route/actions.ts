"use server";

import { optimizeShippingRoute, OptimizeShippingRouteInput } from "@/ai/flows/optimize-shipping-routes";
import { z } from "zod";

const OptimizerSchema = z.object({
  origin: z.string().min(1, "El origen es requerido."),
  destination: z.string().min(1, "El destino es requerido."),
  trafficConditions: z.string().min(1, "Las condiciones del tráfico son requeridas."),
  weather: z.string().min(1, "El clima es requerido."),
  deliverySchedule: z.string().min(1, "El horario de entrega es requerido."),
});

type State = {
  data: Awaited<ReturnType<typeof optimizeShippingRoute>> | null;
  error: string | null;
  message: string | null;
}

export async function getOptimizedRoute(prevState: State, formData: FormData): Promise<State> {
  const validatedFields = OptimizerSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      ...prevState,
      error: "Error de validación",
      message: "Por favor, completa todos los campos requeridos.",
    }
  }

  const input: OptimizeShippingRouteInput = validatedFields.data;

  try {
    const result = await optimizeShippingRoute(input);
    return {
      data: result,
      error: null,
      message: "Ruta optimizada generada con éxito.",
    };
  } catch (e: any) {
    return {
      ...prevState,
      error: "Error de IA",
      message: `No se pudo generar la ruta: ${e.message}`,
    };
  }
}
