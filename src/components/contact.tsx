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
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Contacte</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
            Estem aquí per ajudar-te
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            El nostre equip està llest per resoldre els teus dubtes. Contacta amb nosaltres pel mitjà que prefereixis.
          </p>
        </div>
        <div className="grid gap-12 lg:grid-cols-2">
          <Card className="shadow-xl border-t-4 border-primary">
            <CardHeader>
              <CardTitle className="text-2xl font-black text-primary">Informació de Contacte</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-primary/5 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Correu Electrònic</h3>
                  <a href="mailto:faan832@vidalibarraquer.net" className="text-muted-foreground hover:text-primary transition-colors font-medium">faan832@vidalibarraquer.net</a>
                </div>
              </div>
              
              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-primary/5 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Telèfon d'Atenció</h3>
                  <a href="tel:+34911234567" className="text-muted-foreground hover:text-primary transition-colors font-medium">+34 911 23 45 67</a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-primary/5 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Oficines Centrals</h3>
                  <p className="text-muted-foreground font-medium">Carrer de la Logística, 123, 28001 Madrid, Espanya</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-primary/5 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Horaris d'Atenció</h3>
                  <p className="text-muted-foreground font-medium">Dilluns a Divendres: 9:00 - 18:00</p>
                  <p className="text-muted-foreground font-medium">Dissabtes: 9:00 - 13:00</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <div className="relative rounded-3xl overflow-hidden shadow-2xl h-96 lg:h-auto border-8 border-white">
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
             <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white">
                <p className="text-primary font-black text-sm uppercase tracking-widest mb-1">Localització en temps real</p>
                <p className="text-slate-600 font-medium text-xs">Pots trobar les nostres unitats operant a tot el territori nacional.</p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
