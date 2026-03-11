import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Check } from "lucide-react";

const mapImage = PlaceHolderImages.find((img) => img.id === "routes-map");

export function RoutesCoverage() {
  return (
    <section id="rutas" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Rutes i cobertura</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
            Arribem allà on ens necessitis
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Amb una àmplia xarxa de rutes, oferim cobertura regional, nacional i internacional per connectar la teva mercaderia amb el seu destí.
          </p>
        </div>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col justify-center space-y-4">
            <ul className="grid gap-4">
              <li className="flex items-start gap-3">
                <Check className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <div>
                  <h3 className="font-semibold">Cobertura regional</h3>
                  <p className="text-muted-foreground">Serveis eficients en la teva àrea local i comunitats properes.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Check className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <div>
                  <h3 className="font-semibold">Cobertura nacional</h3>
                  <p className="text-muted-foreground">Connectem les principals ciutats i regions de tot el país.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Check className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <div>
                  <h3 className="font-semibold">Cobertura internacional</h3>
                  <p className="text-muted-foreground">Gestionem els teus enviaments d'importació i exportació amb els nostres socis globals.</p>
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
