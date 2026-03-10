"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Loader, Package, Plus, History, MapPin, Ship, Truck, Warehouse, CheckCircle2, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface BookingRequest {
  id: string;
  data: string;
  usuari: string;
  estat: string;
  detalls: string;
}

export default function BookingPage() {
  const [user, setUser] = useState<string | null>(null);
  const [requests, setRequests] = useState<BookingRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  // Form states
  const [service, setService] = useState("");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [load, setLoad] = useState("");

  const apiId = "652i6tgub4wya";

  const fetchRequests = useCallback(async (currentUserId: string) => {
    try {
      const response = await fetch(`https://sheetdb.io/api/v1/${apiId}?sheet=solicituds`);
      if (!response.ok) throw new Error("Error al carregar l'historial.");
      const data: BookingRequest[] = await response.json();
      
      const userRequests = data.filter(req => 
        String(req.usuari).trim().toLowerCase() === String(currentUserId).trim().toLowerCase()
      );
      setRequests(userRequests.sort((a, b) => b.data.localeCompare(a.data)));
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [apiId]);

  useEffect(() => {
    const savedUsuari = localStorage.getItem("usuari");
    if (!savedUsuari) {
      router.push("/login");
      return;
    }
    setUser(savedUsuari);
    fetchRequests(savedUsuari);
  }, [router, fetchRequests]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const isMagatzem = service === "Magatzem";
    
    if (!service || (!isMagatzem && (!origin || !destination)) || !load) {
      toast({
        title: "Camps incomplets",
        description: "Si us plau, emplena tots els camps necessaris del formulari.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    const bookingId = `BK-${Math.floor(1000 + Math.random() * 9000)}`;
    const today = new Date().toISOString().split('T')[0];
    
    const finalOrigin = isMagatzem ? "Polígon Riu Clar" : origin;
    const finalDest = isMagatzem ? "Polígon Riu Clar" : destination;
    
    // CORRECCIÓ ORTOGRÀFICA AUTOMÀTICA abans d'enviar a l'Excel
    const loadCorrected = load.replace(/palles/gi, 'pallets');
    
    const detailString = `Servei: ${service} | Origen: ${finalOrigin} | Destí: ${finalDest} | Càrrega: ${loadCorrected}`;

    const newBooking = {
      id: bookingId,
      data: today,
      usuari: user,
      estat: "Pendent",
      detalls: detailString
    };

    try {
      const response = await fetch(`https://sheetdb.io/api/v1/${apiId}?sheet=solicituds`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data: [newBooking] }),
      });

      if (!response.ok) throw new Error("Error al guardar la reserva.");

      toast({
        title: "Sol·licitud Enviada",
        description: `La teva reserva ${bookingId} s'ha registrat correctament amb l'ortografia corregida.`,
      });

      setService("");
      setOrigin("");
      setDestination("");
      setLoad("");
      
      if (user) fetchRequests(user);
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const s = (status || "Pendent").toLowerCase();
    switch (s) {
      case "pendent":
        return <Badge className="bg-amber-100 text-amber-700 border-amber-200 hover:bg-amber-100">Pendent</Badge>;
      case "aprovat":
      case "acceptada":
      case "acceptat":
        return <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-100">{status}</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getServiceIcon = (details: string) => {
    if (!details) return <Warehouse className="h-5 w-5" />;
    const d = details.toLowerCase();
    if (d.includes("marítim")) return <Ship className="h-5 w-5" />;
    if (d.includes("terrestre")) return <Truck className="h-5 w-5" />;
    return <Warehouse className="h-5 w-5" />;
  };

  const formatDetails = (details: string) => {
    if (!details) return "Sense detalls especificats";
    // Corregim l'error ortogràfic de forma automàtica per a la visualització de dades antigues
    return details.replace(/palles/gi, 'pallets');
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Header />
      <main className="flex-1 py-12 px-4 md:py-20">
        <div className="container max-w-5xl mx-auto space-y-12">
          
          <div className="space-y-2 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
              <Package className="h-6 w-6 text-primary" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/60">Gestió de Comandes</span>
            </div>
            <h1 className="text-4xl font-black tracking-tight text-primary sm:text-6xl uppercase italic">
              Booking <span className="text-blue-600">Online</span>
            </h1>
            <p className="text-slate-500 font-medium text-lg max-w-xl">
              Sol·licita el teu transport i gestiona les teves càrregues en temps real.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            <div className="lg:col-span-5">
              <Card className="shadow-2xl border-none overflow-hidden sticky top-24">
                <div className="bg-primary h-2 w-full" />
                <CardHeader className="pb-4">
                  <CardTitle className="text-2xl font-black text-primary flex items-center gap-2">
                    <Plus className="h-5 w-5" /> Nova Sol·licitud
                  </CardTitle>
                  <CardDescription>Indica els detalls de la teva mercaderia</CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                  <CardContent className="space-y-5">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Tipus de Servei</Label>
                      <Select onValueChange={setService} value={service}>
                        <SelectTrigger className="h-12 border-2 font-bold">
                          <SelectValue placeholder="Selecciona un servei" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Transport Marítim">Transport Marítim</SelectItem>
                          <SelectItem value="Transport Terrestre">Transport Terrestre</SelectItem>
                          <SelectItem value="Magatzem">Magatzematge i Logística</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {service && service !== "Magatzem" && (
                      <div className="grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
                        <div className="space-y-2">
                          <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Origen</Label>
                          <Input 
                            placeholder="Ex: Barcelona" 
                            className="h-12 border-2 font-bold"
                            value={origin}
                            onChange={(e) => setOrigin(e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Destí</Label>
                          <Input 
                            placeholder="Ex: Nova York" 
                            className="h-12 border-2 font-bold"
                            value={destination}
                            onChange={(e) => setDestination(e.target.value)}
                          />
                        </div>
                      </div>
                    )}

                    {service === "Magatzem" && (
                      <div className="p-4 bg-blue-50 border-2 border-blue-100 rounded-xl animate-in fade-in slide-in-from-top-2 duration-300">
                        <p className="text-xs font-bold text-blue-700 uppercase tracking-widest mb-1">Ubicació Fixa</p>
                        <p className="text-sm font-black text-blue-900 flex items-center gap-2">
                          <MapPin className="h-4 w-4" /> Polígon Riu Clar (Tarragona)
                        </p>
                      </div>
                    )}

                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Detalls de la Càrrega</Label>
                      <Textarea 
                        placeholder="Ex: 5 pallets de material elèctric, 450kg..." 
                        className="min-h-[120px] border-2 font-medium"
                        value={load}
                        onChange={(e) => setLoad(e.target.value)}
                      />
                    </div>
                  </CardContent>
                  <CardFooter className="pt-2">
                    <Button 
                      type="submit" 
                      className="w-full h-14 text-lg font-black bg-primary shadow-xl transition-all hover:scale-[1.02]"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader className="mr-2 h-5 w-5 animate-spin" /> Processant...
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="mr-2 h-5 w-5" /> Enviar Sol·licitud
                        </>
                      )}
                    </Button>
                  </CardFooter>
                </form>
              </Card>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center justify-between border-b pb-4">
                <h2 className="text-2xl font-black text-primary flex items-center gap-2">
                  <History className="h-6 w-6" /> L'historial de {user}
                </h2>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total: {requests.length}</span>
              </div>

              {isLoading ? (
                <div className="flex flex-col items-center justify-center py-20 space-y-4">
                  <Loader className="h-12 w-12 animate-spin text-primary/20" />
                  <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Sincronitzant historial...</p>
                </div>
              ) : requests.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed">
                  <AlertCircle className="h-12 w-12 text-slate-200 mx-auto mb-4" />
                  <p className="text-slate-500 font-bold">No hi ha cap sol·licitud registrada.</p>
                </div>
              ) : (
                <div className="grid gap-4">
                  {requests.map((req) => (
                    <Card key={req.id} className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/20 bg-white overflow-hidden">
                      <CardContent className="p-0">
                        <div className="flex flex-col md:flex-row">
                          <div className="p-6 md:w-48 bg-slate-50 border-r flex flex-col items-center justify-center text-center gap-2">
                            <div className="p-3 bg-white rounded-xl shadow-sm text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                              {getServiceIcon(req.detalls)}
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-tighter text-slate-400">ID: {req.id}</span>
                            <span className="text-xs font-bold text-primary">{req.data}</span>
                          </div>
                          <div className="p-6 flex-1 space-y-4">
                            <div className="flex items-center justify-between">
                               {getStatusBadge(req.estat)}
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm font-medium text-slate-600 leading-relaxed italic">
                                  {formatDetails(req.detalls)}
                                </p>
                            </div>
                            <div className="flex items-center gap-4 pt-2">
                                <div className="flex items-center gap-1 text-[10px] font-black uppercase text-primary/40">
                                   <MapPin className="h-3 w-3" /> Gestió Activa
                                </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
