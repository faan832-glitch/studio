"use client";

import { useFormState, useFormStatus } from "react-dom";
import { getOptimizedRoute } from "./actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { AlertCircle, Bot, CheckCircle, Loader, Route } from "lucide-react";

const initialState = {
  data: null,
  error: null,
  message: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full" size="lg">
      {pending ? (
        <>
          <Loader className="mr-2 h-4 w-4 animate-spin" /> Optimizando...
        </>
      ) : (
        <>
          <Bot className="mr-2 h-4 w-4" /> Generar Ruta Optimizada
        </>
      )}
    </Button>
  );
}

export function RouteOptimizerForm() {
  const [state, formAction] = useFormState(getOptimizedRoute, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
      toast({
        title: state.error ? "Error" : "Éxito",
        description: state.message,
        variant: state.error ? "destructive" : "default",
      });
    }
  }, [state, toast]);

  return (
    <div>
      <Card className="shadow-lg">
        <form action={formAction}>
          <CardHeader>
            <CardTitle>Parámetros de la Ruta</CardTitle>
            <CardDescription>
              Introduce los detalles para que la IA calcule la mejor ruta.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="origin">Origen</Label>
                <Input id="origin" name="origin" placeholder="Ej: Almacén Central, Madrid" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="destination">Destino</Label>
                <Input id="destination" name="destination" placeholder="Ej: Cliente Final, Barcelona" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="trafficConditions">Condiciones del tráfico</Label>
              <Textarea
                id="trafficConditions"
                name="trafficConditions"
                placeholder="Ej: Tráfico denso en A-2, obras en AP-7"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="weather">Clima</Label>
              <Input
                id="weather"
                name="weather"
                placeholder="Ej: Lluvia ligera, viento moderado"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="deliverySchedule">Horario de entrega</Label>
              <Input
                id="deliverySchedule"
                name="deliverySchedule"
                placeholder="Ej: Entrega antes de las 16:00"
              />
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

      {state.data && (
        <Card className="mt-8 shadow-lg animate-fade-in-up">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Route className="text-primary" />
              Resultado de la Optimización
            </CardTitle>
            <CardDescription>
              Esta es la ruta recomendada por nuestra IA para máxima eficiencia.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold">Ruta Optimizada</h3>
              <p className="text-muted-foreground">{state.data.optimizedRoute}</p>
            </div>
            <div>
              <h3 className="font-semibold">Tiempo Estimado de Viaje</h3>
              <p className="text-muted-foreground">{state.data.estimatedTravelTime}</p>
            </div>
            <div>
              <h3 className="font-semibold flex items-center gap-2">
                <CheckCircle className="text-green-500"/>
                Recomendaciones Adicionales
              </h3>
              <p className="text-muted-foreground">{state.data.recommendations}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {state.error && (
        <Card className="mt-8 shadow-lg animate-fade-in-up bg-destructive/10 border-destructive">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertCircle />
              Error al generar la ruta
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-destructive-foreground">{state.message}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
