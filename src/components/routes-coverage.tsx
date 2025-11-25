import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Check } from "lucide-react";

const mapImage = PlaceHolderImages.find((img) => img.id === "routes-map");

export function RoutesCoverage() {
  return (
    <section id="rutas" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Rutas y Cobertura</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
            Llegamos a donde nos necesites
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Con una amplia red de rutas, ofrecemos cobertura regional, nacional e internacional para conectar tu mercancía con su destino.
          </p>
        </div>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col justify-center space-y-4">
            <ul className="grid gap-4">
              <li className="flex items-start gap-3">
                <Check className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <div>
                  <h3 className="font-semibold">Cobertura Regional</h3>
                  <p className="text-muted-foreground">Servicios eficientes en tu área local y comunidades cercanas.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Check className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <div>
                  <h3 className="font-semibold">Cobertura Nacional</h3>
                  <p className="text-muted-foreground">Conectamos las principales ciudades y regiones de todo el país.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Check className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <div>
                  <h3 className="font-semibold">Cobertura Internacional</h3>
                  <p className="text-muted-foreground">Gestionamos tus envíos de importación y exportación con nuestros socios globales.</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="relative rounded-lg overflow-hidden shadow-lg">
            {mapImage && (
              <Image
                src={mapImage.imageUrl}
                alt={mapImage.description}
                width={1200}
                height={600}
                className="w-full h-full object-cover"
                data-ai-hint={mapImage.imageHint}
              />
            )}
             <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
