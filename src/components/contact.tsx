"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock, Send, Loader, AlertCircle, FileWarning, ShieldAlert, MessageSquare } from "lucide-react";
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
  const [contactState, handleContactSubmit] = useForm("xnnevbeg");
  const [complaintState, handleComplaintSubmit] = useForm("xnnevbeg");
  const { toast } = useToast();

  useEffect(() => {
    if (contactState.succeeded) {
      toast({
        title: "Consulta enviada",
        description: "El teu missatge ha estat rebut correctament.",
      });
    }
  }, [contactState.succeeded, toast]);

  useEffect(() => {
    if (complaintState.succeeded) {
      toast({
        title: "Reclamació registrada",
        description: "Hem registrat la teva reclamació oficialment. Et respondrem amb prioritat.",
        variant: "default",
      });
    }
  }, [complaintState.succeeded, toast]);

  return (
    <section id="contacto" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-bold uppercase tracking-wider">Atenció al Client</div>
          <h2 className="text-3xl font-black tracking-tighter sm:text-5xl font-headline text-primary uppercase italic">
            Estem aquí per <span className="text-blue-600">ajudar-te</span>
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-medium">
            Tria el canal més adequat per a la teva necessitat: consultes generals o gestió d'incidències.
          </p>
        </div>

        {/* Secció 1: Contacte General */}
        <div className="grid gap-12 lg:grid-cols-2 items-start mb-24">
          <div className="space-y-8">
            <Card className="shadow-xl border-t-4 border-primary bg-white overflow-hidden">
              <CardHeader className="bg-slate-50/50 border-b">
                <CardTitle className="text-2xl font-black text-primary flex items-center gap-2">
                  <ShieldAlert className="h-6 w-6 text-primary" /> Informació Directa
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
            </div>
          </div>

          <Card className="shadow-2xl border-t-4 border-blue-600 bg-white overflow-hidden">
            <CardHeader className="bg-blue-50/50 border-b">
              <CardTitle className="text-2xl font-black text-primary flex items-center gap-2">
                <MessageSquare className="h-6 w-6 text-blue-600" /> Formulari de Contacte
              </CardTitle>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Consultes generals, pressupostos i dubtes</p>
            </CardHeader>
            <CardContent className="pt-8">
              <form onSubmit={handleContactSubmit} className="space-y-5">
                <input type="hidden" name="_subject" value="Nova Consulta General" />
                <div className="space-y-2">
                  <Label htmlFor="contact-name" className="font-black uppercase text-[10px] tracking-widest text-slate-400">Nom Complet</Label>
                  <Input 
                    id="contact-name" 
                    name="name" 
                    placeholder="Escriu el teu nom" 
                    required 
                    className="h-12 border-2 focus:border-blue-600 transition-all font-bold text-primary"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="contact-email" className="font-black uppercase text-[10px] tracking-widest text-slate-400">Correu Electrònic</Label>
                  <Input 
                    id="contact-email" 
                    type="email" 
                    name="email" 
                    placeholder="correu@exemple.com" 
                    required 
                    className="h-12 border-2 focus:border-blue-600 transition-all font-bold text-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-message" className="font-black uppercase text-[10px] tracking-widest text-slate-400">Missatge</Label>
                  <Textarea 
                    id="contact-message" 
                    name="message" 
                    placeholder="Explica'ns en què et podem ajudar..." 
                    required 
                    className="min-h-[150px] border-2 focus:border-blue-600 transition-all font-medium text-slate-700"
                  />
                </div>

                <Button 
                  type="submit" 
                  disabled={contactState.submitting} 
                  className="w-full h-14 text-lg font-black bg-primary hover:bg-primary/90 shadow-xl transition-all hover:scale-[1.02] mt-4"
                >
                  {contactState.submitting ? (
                    <><Loader className="mr-2 h-6 w-6 animate-spin" /> Enviant...</>
                  ) : (
                    <><Send className="mr-2 h-5 w-5" /> Enviar Consulta</>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Secció 2: Reclamacions i Queixes (Separada) */}
        <div className="grid gap-12 lg:grid-cols-2 items-start border-t-4 border-dashed pt-24">
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="inline-block rounded-lg bg-amber-100 text-amber-700 px-3 py-1 text-sm font-bold uppercase tracking-wider">Canal d'Incidències</div>
              <h2 className="text-3xl font-black tracking-tighter sm:text-4xl font-headline text-amber-700 uppercase italic">
                Reclamacions i <span className="text-amber-600">Queixes</span>
              </h2>
              <p className="text-slate-600 font-medium leading-relaxed">
                D'acord amb la normativa de consum, oferim aquest canal específic per a la gestió formal d'incidències, pèrdues o retards en el servei.
              </p>
            </div>

            <Card className="shadow-lg border-l-8 border-amber-500 bg-amber-50/30 overflow-hidden">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-amber-100 rounded-xl text-amber-600">
                    <FileWarning className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-black text-amber-800 uppercase text-xs tracking-widest">Procediment Oficial</h3>
                    <p className="text-sm font-bold text-amber-700">Disposem de fulls oficials de queixa a la nostra seu central.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-amber-100 rounded-xl text-amber-600">
                    <AlertCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-black text-amber-800 uppercase text-xs tracking-widest">Temps de Resposta</h3>
                    <p className="text-sm font-bold text-amber-700">Les reclamacions enviades per aquest formulari es responen en un màxim de 48h laborables.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="shadow-2xl border-t-4 border-amber-500 bg-white overflow-hidden">
            <CardHeader className="bg-amber-50/50 border-b border-amber-100">
              <CardTitle className="text-2xl font-black text-amber-800 flex items-center gap-2">
                <FileWarning className="h-6 w-6 text-amber-600" /> Formulari de Reclamació
              </CardTitle>
              <p className="text-xs font-bold text-amber-600/70 uppercase tracking-widest mt-1">Exclusiu per a incidències de servei i reclamacions oficials</p>
            </CardHeader>
            <CardContent className="pt-8">
              <form onSubmit={handleComplaintSubmit} className="space-y-5">
                <input type="hidden" name="_subject" value="RECLAMACIÓ OFICIAL - TRANSANKOURI" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="complaint-name" className="font-black uppercase text-[10px] tracking-widest text-slate-400">Nom / Empresa</Label>
                    <Input 
                      id="complaint-name" 
                      name="name" 
                      required 
                      className="h-12 border-2 border-amber-100 focus:border-amber-500 transition-all font-bold text-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="complaint-order" className="font-black uppercase text-[10px] tracking-widest text-slate-400">Nº d'Enviament / Albarà</Label>
                    <Input 
                      id="complaint-order" 
                      name="order_id" 
                      placeholder="Ex: BK-1234"
                      required 
                      className="h-12 border-2 border-amber-100 focus:border-amber-500 transition-all font-bold text-primary"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="complaint-email" className="font-black uppercase text-[10px] tracking-widest text-slate-400">Email de Contacte</Label>
                  <Input 
                    id="complaint-email" 
                    type="email" 
                    name="email" 
                    required 
                    className="h-12 border-2 border-amber-100 focus:border-amber-500 transition-all font-bold text-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="complaint-detail" className="font-black uppercase text-[10px] tracking-widest text-slate-400">Detall de la Reclamació</Label>
                  <Textarea 
                    id="complaint-detail" 
                    name="complaint_details" 
                    placeholder="Descriu detalladament el motiu de la teva queixa..." 
                    required 
                    className="min-h-[180px] border-2 border-amber-100 focus:border-amber-500 transition-all font-medium text-slate-700"
                  />
                </div>

                <Button 
                  type="submit" 
                  disabled={complaintState.submitting} 
                  className="w-full h-14 text-lg font-black bg-amber-600 hover:bg-amber-700 shadow-xl transition-all hover:scale-[1.02] mt-4 text-white"
                >
                  {complaintState.submitting ? (
                    <><Loader className="mr-2 h-6 w-6 animate-spin" /> Registrant reclamació...</>
                  ) : (
                    <><FileWarning className="mr-2 h-5 w-5" /> Enviar Reclamació Oficial</>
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
