import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Globe, Anchor, Truck, Building2, PackageCheck } from "lucide-react";

const servicesData = [
  {
    icon: <Globe className="w-8 h-8 text-primary" />,
    title: "Transport nacional",
    description: "Enviaments terrestres porta a porta a tot el territori nacional.",
    imageId: "service-national",
  },
  {
    icon: <Anchor className="w-8 h-8 text-primary" />,
    title: "Transport internacional",
    description: "Solucions d'importació i exportació per connectar el teu negoci amb el món.",
    imageId: "service-international",
  },
  {
    icon: <Truck className="w-8 h-8 text-primary" />,
    title: "Càrrega pesant",
    description: "Transport especialitzat per a maquinària, materials de construcció i més.",
    imageId: "service-heavy-load",
  },
  {
    icon: <PackageCheck className="w-8 h-8 text-primary" />,
    title: "Paqueteria urgent",
    description: "Entregues ràpides i segures en 24-48 hores per als teus enviaments més importants.",
    imageId: "service-express",
  },
  {
    icon: <Building2 className="w-8 h-8 text-primary" />,
    title: "Logística empresarial",
    description: "Solucions de logística i emmagatzematge dedicades i a la mida de la teva empresa.",
    imageId: "service-logistics",
  },
];

export function Services() {
  return (
    <section id="servicios" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Els nostres serveis</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
            Solucions a la teva mida
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Oferim una àmplia gamma de serveis de transport i logística per satisfer les necessitats del teu negoci o personals.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service, index) => {
            const imageData = PlaceHolderImages.find((img) => img.id === service.imageId);
            return (
              <Card key={index} className="flex flex-col overflow-hidden transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl">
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
                <CardHeader className="flex-grow">
                  <div className="flex items-start gap-4">
                    {service.icon}
                    <div className="flex-1">
                      <CardTitle>{service.title}</CardTitle>
                      <p className="text-muted-foreground mt-2">{service.description}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" asChild>
                    <Link href="/servicios">Més info</Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
