"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock, Send, Loader, AlertCircle, FileWarning, ShieldAlert } from "lucide-react";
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
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-bold uppercase tracking-wider">Atenció al Client</div>
          <h2 className="text-3xl font-black tracking-tighter sm:text-5xl font-headline text-primary uppercase italic">
            Estem aquí per <span className="text-blue-600">ajudar-te</span>
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-medium">
            El nostre equip està llest per resoldre els teus dubtes o gestionar qualsevol incidència.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 items-start">
          <div className="space-y-8">
            <Card className="shadow-xl border-t-4 border-primary bg-white overflow-hidden">
              <CardHeader className="bg-slate-50/50 border-b">
                <CardTitle className="text-2xl font-black text-primary flex items-center gap-2">
                  <ShieldAlert className="h-6 w-6 text-primary" /> Informació de Contacte
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 pt-6">
                <div className="flex items-start gap-4 group">
                  <div className="p-3 bg-primary/5 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-black text-sm uppercase tracking-widest text-slate-400 mb-1">Correu Electrònic</h3>
                    <a 
                      href="mailto:faan832@vidalibarraquer.net" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-blue-600 transition-colors font-bold text-lg break-all"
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
                    <h3 className="font-black text-sm uppercase tracking-widest text-slate-400 mb-1">Telèfon d'Atenció</h3>
                    <a href="tel:+34911234567" className="text-primary hover:text-blue-600 transition-colors font-bold text-lg">+34 911 23 45 67</a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="p-3 bg-primary/5 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-black text-sm uppercase tracking-widest text-slate-400 mb-1">Oficines Centrals</h3>
                    <p className="text-slate-700 font-bold">Carrer de la Logística, 123, 28001 Madrid, Espanya</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="p-3 bg-primary/5 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-black text-sm uppercase tracking-widest text-slate-400 mb-1">Horaris d'Atenció</h3>
                    <p className="text-slate-700 font-bold">Dilluns a Divendres: 9:00 - 18:00</p>
                    <p className="text-slate-600 font-medium">Dissabtes: 9:00 - 13:00</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-xl border-t-4 border-amber-500 bg-amber-50/20 overflow-hidden">
              <CardHeader className="bg-amber-50 border-b border-amber-100">
                <CardTitle className="text-xl font-black text-amber-700 flex items-center gap-2">
                  <FileWarning className="h-6 w-6" /> Reclamacions i Queixes
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-6">
                <p className="text-sm text-amber-900/80 font-bold leading-relaxed">
                  D'acord amb la normativa de consum, t'informem del procediment per a la gestió d'incidències:
                </p>
                <div className="grid gap-3">
                  <div className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-amber-200 shadow-sm">
                    <div className="p-2 bg-amber-100 rounded-lg text-amber-600">
                      <AlertCircle className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase text-amber-800 tracking-[0.2em] mb-1">Fulls de Reclamació</p>
                      <p className="text-xs font-bold text-amber-700">Disposem de fulls oficials de queixa/reclamació a la nostra seu física.</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-amber-200 shadow-sm">
                    <div className="p-2 bg-amber-100 rounded-lg text-amber-600">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase text-amber-800 tracking-[0.2em] mb-1">Canal Telemàtic Prioritari</p>
                      <p className="text-xs font-bold text-amber-700">Pots enviar la teva reclamació directament a <span className="underline italic">incidencies@transankouri.cat</span></p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="relative rounded-3xl overflow-hidden shadow-2xl h-64 border-8 border-white group">
              {mapImage && (
                <Image
                  src={mapImage.imageUrl}
                  alt={mapImage.description}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  data-ai-hint={mapImage.imageHint}
                />
              )}
               <div className="absolute inset-0 bg-primary/10 pointer-events-none" />
               <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-4 py-2 rounded-xl border shadow-lg">
                  <p className="text-[10px] font-black text-primary uppercase tracking-widest">Ubicació Logística</p>
                  <p className="text-xs font-bold text-slate-600">Seu Central Madrid</p>
               </div>
            </div>
          </div>

          <Card className="shadow-2xl border-t-4 border-blue-600 bg-white overflow-hidden">
            <CardHeader className="bg-blue-50/50 border-b">
              <CardTitle className="text-2xl font-black text-primary flex items-center gap-2">
                <Send className="h-6 w-6 text-blue-600" /> Formulari de Contacte
              </CardTitle>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">També per a reclamacions oficials</p>
            </CardHeader>
            <CardContent className="pt-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="full-name" className="font-black uppercase text-[10px] tracking-widest text-slate-400">Nom Complet o Empresa</Label>
                  <Input 
                    id="full-name" 
                    name="name" 
                    placeholder="Escriu el teu nom o el de la teva empresa" 
                    required 
                    className="h-12 border-2 focus:border-blue-600 transition-all font-bold text-primary"
                  />
                  <ValidationError prefix="Name" field="name" errors={state.errors} className="text-xs text-destructive font-bold" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email-address" className="font-black uppercase text-[10px] tracking-widest text-slate-400">Correu Electrònic</Label>
                  <Input 
                    id="email-address" 
                    type="email" 
                    name="email" 
                    placeholder="correu@exemple.com" 
                    required 
                    className="h-12 border-2 focus:border-blue-600 transition-all font-bold text-primary"
                  />
                  <ValidationError prefix="Email" field="email" errors={state.errors} className="text-xs text-destructive font-bold" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject" className="font-black uppercase text-[10px] tracking-widest text-slate-400">Assumpte de la consulta</Label>
                  <Input 
                    id="subject" 
                    name="subject" 
                    placeholder="Ex: Consulta sobre enviament / Reclamació de servei" 
                    required 
                    className="h-12 border-2 focus:border-blue-600 transition-all font-bold text-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="font-black uppercase text-[10px] tracking-widest text-slate-400">Missatge / Detall de la queixa</Label>
                  <Textarea 
                    id="message" 
                    name="message" 
                    placeholder="Explica'ns en què et podem ajudar o descriu detalladament la teva reclamació..." 
                    required 
                    className="min-h-[180px] border-2 focus:border-blue-600 transition-all font-medium text-slate-700"
                  />
                  <ValidationError prefix="Message" field="message" errors={state.errors} className="text-xs text-destructive font-bold" />
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                   <p className="text-[9px] font-bold text-slate-400 leading-tight">
                     En enviar aquest formulari, acceptes el tractament de les teves dades per a la gestió de la consulta o reclamació segons la nostra política de privacitat.
                   </p>
                </div>

                <Button 
                  type="submit" 
                  disabled={state.submitting} 
                  className="w-full h-14 text-lg font-black bg-primary hover:bg-primary/90 shadow-xl transition-all hover:scale-[1.02] mt-4"
                >
                  {state.submitting ? (
                    <>
                      <Loader className="mr-2 h-6 w-6 animate-spin" /> Processant enviament...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5" /> Enviar ara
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