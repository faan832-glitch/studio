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
          <Loader className="mr-2 h-4 w-4 animate-spin" /> Optimitzant...
        </>
      ) : (
        <>
          <Bot className="mr-2 h-4 w-4" /> Generar ruta optimitzada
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
        title: state.error ? "Error" : "Èxit",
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
            <CardTitle>Paràmetres de la ruta</CardTitle>
            <CardDescription>
              Introdueix els detalls perquè la IA calculi la millor ruta.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="origin">Origen</Label>
                <Input id="origin" name="origin" placeholder="Ex: Magatzem Central, Barcelona" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="destination">Destí</Label>
                <Input id="destination" name="destination" placeholder="Ex: Client Final, Madrid" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="trafficConditions">Condicions del trànsit</Label>
              <Textarea
                id="trafficConditions"
                name="trafficConditions"
                placeholder="Ex: Trànsit dens a la AP-7, obres a la A-2"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="weather">Clima</Label>
              <Input
                id="weather"
                name="weather"
                placeholder="Ex: Pluja lleugera, vent moderat"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="deliverySchedule">Horari de lliurament</Label>
              <Input
                id="deliverySchedule"
                name="deliverySchedule"
                placeholder="Ex: Lliurament abans de les 16:00"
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
              Resultat de l'optimització
            </CardTitle>
            <CardDescription>
              Aquesta és la ruta recomanada per la nostra IA per a la màxima eficiència.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold">Ruta optimitzada</h3>
              <p className="text-muted-foreground">{state.data.optimizedRoute}</p>
            </div>
            <div>
              <h3 className="font-semibold">Temps estimat de viatge</h3>
              <p className="text-muted-foreground">{state.data.estimatedTravelTime}</p>
            </div>
            <div>
              <h3 className="font-semibold flex items-center gap-2">
                <CheckCircle className="text-emerald-500"/>
                Recomanacions addicionals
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
