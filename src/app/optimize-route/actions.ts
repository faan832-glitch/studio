"use server";

import { optimizeShippingRoute, OptimizeShippingRouteInput } from "@/ai/flows/optimize-shipping-routes";
import { z } from "zod";

const OptimizerSchema = z.object({
  origin: z.string().min(1, "L'origen és requerit."),
  destination: z.string().min(1, "El destí és requerit."),
  trafficConditions: z.string().min(1, "Les condicions del trànsit són requerides."),
  weather: z.string().min(1, "El clima és requerit."),
  deliverySchedule: z.string().min(1, "L'horari de lliurament és requerit."),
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
      error: "Error de validació",
      message: "Si us plau, completa tots els camps requerits.",
    }
  }

  const input: OptimizeShippingRouteInput = validatedFields.data;

  try {
    const result = await optimizeShippingRoute(input);
    return {
      data: result,
      error: null,
      message: "Ruta optimitzada generada amb èxit.",
    };
  } catch (e: any) {
    return {
      ...prevState,
      error: "Error d'IA",
      message: `No s'ha pogut generar la ruta: ${e.message}`,
    };
  }
}
