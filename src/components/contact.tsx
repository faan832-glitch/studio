"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock, Send, Loader, AlertCircle, FileWarning } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useForm, ValidationError } from "@formspree/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useEffect } from "react";

const mapImage = PlaceHolderImages.find((img) => img.id === "contact-map");

export function Contact() {
  const [state, handleSubmit] = useForm("xnnevbeg");
  const { toast } = useToast();

  useEffect(() => {
    if (state.succeeded) {
      toast({
        title: "Missatge enviat",
        description: "Gràcies per contactar amb nosaltres. Et respondrem aviat.",
      });
    }
  }, [state.succeeded, toast]);

  return (
    <section id="contacto" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Contacte</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline text-primary uppercase italic">
            Estem aquí per <span className="text-blue-600">ajudar-te</span>
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-medium">
            El nostre equip està llest per resoldre els teus dubtes. Contacta amb nosaltres pel mitjà que prefereixis.
          </p>
        </div>
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <Card className="shadow-xl border-t-4 border-primary bg-white">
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
                    <a 
                      href="mailto:faan832@vidalibarraquer.net" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors font-medium break-all"
                    >
                      faan832@vidalibarraquer.net
                    </a>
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

            <Card className="shadow-xl border-t-4 border-amber-500 bg-amber-50/30">
              <CardHeader>
                <CardTitle className="text-xl font-black text-amber-700 flex items-center gap-2">
                  <AlertCircle className="h-6 w-6" /> Reclamacions i Queixes
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-amber-900/70 font-medium leading-relaxed">
                  A TRANSANKOURI la teva satisfacció és el més important. Si has tingut qualsevol incidència amb el nostre servei, disposes dels següents canals:
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-amber-100">
                    <FileWarning className="h-5 w-5 text-amber-600" />
                    <div>
                      <p className="text-xs font-black uppercase text-amber-800 tracking-widest">Fulls Oficials</p>
                      <p className="text-xs font-medium text-amber-700">Disposem de fulls oficials de queixa i reclamació a la nostra seu.</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-amber-100">
                    <Mail className="h-5 w-5 text-amber-600" />
                    <div>
                      <p className="text-xs font-black uppercase text-amber-800 tracking-widest">Canal Prioritari</p>
                      <p className="text-xs font-medium text-amber-700">Envia un correu a <span className="font-bold">incidencies@transankouri.cat</span> per a una gestió ràpida.</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="relative rounded-3xl overflow-hidden shadow-2xl h-64 border-8 border-white">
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

          <Card className="shadow-xl border-t-4 border-blue-600 bg-white">
            <CardHeader>
              <CardTitle className="text-2xl font-black text-primary">Envia'ns un missatge</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="full-name" className="font-bold uppercase text-[10px] tracking-widest text-slate-400">Nom Complet</Label>
                  <Input 
                    id="full-name" 
                    name="name" 
                    placeholder="Escriu el teu nom" 
                    required 
                    className="h-12 border-2 focus:border-primary font-bold"
                  />
                  <ValidationError prefix="Name" field="name" errors={state.errors} className="text-xs text-destructive" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email-address" className="font-bold uppercase text-[10px] tracking-widest text-slate-400">Correu Electrònic</Label>
                  <Input 
                    id="email-address" 
                    type="email" 
                    name="email" 
                    placeholder="correu@exemple.com" 
                    required 
                    className="h-12 border-2 focus:border-primary font-bold"
                  />
                  <ValidationError prefix="Email" field="email" errors={state.errors} className="text-xs text-destructive" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject" className="font-bold uppercase text-[10px] tracking-widest text-slate-400">Assumpte</Label>
                  <Input 
                    id="subject" 
                    name="subject" 
                    placeholder="Motiu de la consulta o reclamació" 
                    required 
                    className="h-12 border-2 focus:border-primary font-bold"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="font-bold uppercase text-[10px] tracking-widest text-slate-400">Missatge</Label>
                  <Textarea 
                    id="message" 
                    name="message" 
                    placeholder="Com et podem ajudar o quina és la teva reclamació?" 
                    required 
                    className="min-h-[150px] border-2 focus:border-primary font-medium"
                  />
                  <ValidationError prefix="Message" field="message" errors={state.errors} className="text-xs text-destructive" />
                </div>

                <Button 
                  type="submit" 
                  disabled={state.submitting} 
                  className="w-full h-12 text-lg font-black bg-primary hover:bg-primary/90 shadow-xl transition-all hover:scale-[1.02]"
                >
                  {state.submitting ? (
                    <>
                      <Loader className="mr-2 h-5 w-5 animate-spin" /> Enviant...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5" /> Enviar Formulari
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
