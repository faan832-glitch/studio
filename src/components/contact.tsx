import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const mapImage = PlaceHolderImages.find((img) => img.id === "contact-map");

export function Contact() {
  return (
    <section id="contacto" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Contacto</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
            ¿Hablamos?
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Nuestro equipo está listo para ayudarte. Contáctanos por el medio que prefieras.
          </p>
        </div>
        <div className="grid gap-12 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Información de Contacto</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start gap-4">
                <Phone className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">Teléfono</h3>
                  <a href="tel:+34911234567" className="text-muted-foreground hover:text-primary transition-colors">+34 911 23 45 67</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <a href="mailto:contacto@transankouri.com" className="text-muted-foreground hover:text-primary transition-colors">contacto@transankouri.com</a>
                </div>
              </div>
               <div className="flex items-start gap-4">
                <Phone className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">WhatsApp</h3>
                  <a href="https://wa.me/34611234567" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">+34 611 23 45 67</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">Dirección</h3>
                  <p className="text-muted-foreground">Calle de la Logística, 123, 28001 Madrid, España</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">Horarios de atención</h3>
                  <p className="text-muted-foreground">Lunes a Viernes: 9:00 - 18:00</p>
                  <p className="text-muted-foreground">Sábados: 9:00 - 13:00</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <div className="relative rounded-lg overflow-hidden shadow-lg h-96 lg:h-auto">
            {mapImage && (
              <Image
                src={mapImage.imageUrl}
                alt={mapImage.description}
                fill
                className="object-cover"
                data-ai-hint={mapImage.imageHint}
              />
            )}
             <div className="absolute inset-0 bg-primary/10 pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
