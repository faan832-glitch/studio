import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CheckCircle } from "lucide-react";

const fleetData = [
  {
    name: "Camiones de Larga Distancia",
    description: "Nuestra flota de camiones modernos y eficientes está lista para cubrir cualquier ruta nacional.",
    imageId: "fleet-long-distance",
  },
  {
    name: "Furgonetas Rápidas",
    description: "Para entregas urbanas y paquetería urgente, contamos con furgonetas ágiles y confiables.",
    imageId: "fleet-vans",
  },
  {
    name: "Transporte Refrigerado",
    description: "Vehículos con control de temperatura para garantizar la cadena de frío de tus productos.",
    imageId: "fleet-refrigerated",
  },
  {
    name: "Vehículos Especiales",
    description: "Soluciones para cargas de gran tamaño o que requieren un manejo especializado.",
    imageId: "fleet-special",
  },
];

export function Fleet() {
  return (
    <section id="flota" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Nuestra Flota</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
            Tecnología y Mantenimiento de Vanguardia
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Invertimos en una flota moderna y bien mantenida para garantizar la seguridad y puntualidad de cada envío.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {fleetData.map((vehicle) => {
            const imageData = PlaceHolderImages.find((img) => img.id === vehicle.imageId);
            return (
              <Card key={vehicle.name} className="overflow-hidden">
                {imageData && (
                  <div className="relative h-48 w-full">
                    <Image
                      src={imageData.imageUrl}
                      alt={imageData.description}
                      fill
                      className="object-cover"
                      data-ai-hint={imageData.imageHint}
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{vehicle.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{vehicle.description}</CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <div className="mt-12 text-center">
            <div className="flex items-center justify-center gap-2 text-lg font-semibold text-primary">
                <CheckCircle className="h-6 w-6" />
                <span>Toda nuestra flota cuenta con GPS integrado para monitoreo 24/7.</span>
            </div>
        </div>
      </div>
    </section>
  );
}
