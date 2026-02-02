
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, Loader, Search, CheckCircle, Package, Truck, Warehouse, MapPin, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

type ShipmentData = {
  id: string;
  tracking_code: string;
  origen: string;
  destí: string;
  estat: string;
  ubicacio: string;
  eta: string;
};

const statusConfig: Record<string, { value: number; color: string; textColor: string; icon: React.ReactNode; label: string }> = {
  "En magatzem": {
    value: 15,
    color: "bg-slate-400",
    textColor: "text-slate-500",
    icon: <Warehouse className="h-5 w-5" />,
    label: "En Magatzem"
  },
  "En trànsit": {
    value: 55,
    color: "bg-blue-600",
    textColor: "text-blue-600",
    icon: <Truck className="h-5 w-5" />,
    label: "En Trànsit"
  },
  "Lliurat": {
    value: 100,
    color: "bg-emerald-600",
    textColor: "text-emerald-600",
    icon: <CheckCircle className="h-5 w-5" />,
    label: "Lliurat"
  },
};

export function TrackingClient() {
  const [trackingCode, setTrackingCode] = useState("");
  const [shipment, setShipment] = useState<ShipmentData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingCode) {
      setError("Si us plau, introdueix un codi de seguiment.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setShipment(null);

    try {
      // Fem servir l'ID d'API correcte i normalitzem la cerca
      const response = await fetch(
        `https://sheetdb.io/api/v1/652i6tgub4wya/search?tracking_code=${encodeURIComponent(trackingCode.trim())}`
      );
      if (!response.ok) {
        throw new Error("Error en la connexió amb el servidor.");
      }
      const data: any[] = await response.json();

      if (data && data.length > 0) {
        const raw = data[0];
        // Mapegem els camps per assegurar que es llegeixen independentment de la capitalització
        const normalized: ShipmentData = {
          id: raw.id || raw.ID || raw.Id || "N/A",
          tracking_code: raw.tracking_code || raw.Tracking_code || trackingCode,
          origen: raw.origen || raw.Origen || raw.origin || raw.Origin || "No especificat",
          destí: raw.destí || raw.Destí || raw.desti || raw.Desti || raw.destination || raw.Destination || "No especificat",
          estat: raw.estat || raw.Estat || raw.status || raw.Status || "En magatzem",
          ubicacio: raw.ubicacio || raw.Ubicacio || raw.location || raw.Location || raw.ubicación || raw.Ubicación || "Pendent d'actualitzar",
          eta: raw.eta || raw.ETA || raw.Eta || "Pendent",
        };
        setShipment(normalized);
      } else {
        setError("Codi no trobat. Si us plau, verifica el codi i torna a intentar-ho.");
      }
    } catch (err) {
      setError("Hi ha hagut un problema en obtenir la informació. Intenta-ho més tard.");
    } finally {
      setIsLoading(false);
    }
  };

  const currentStatus = shipment ? (statusConfig[shipment.estat] || statusConfig["En magatzem"]) : null;

  return (
    <div className="mx-auto max-w-4xl px-4">
      <div className="space-y-4 text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl font-headline text-primary">
          Localitza el teu enviament
        </h1>
        <p className="text-muted-foreground md:text-xl max-w-2xl mx-auto">
          Consulta l'estat en temps real i la ubicació del teu paquet amb el nostre sistema intel·ligent.
        </p>
      </div>

      <Card className="shadow-2xl border-t-8 border-primary overflow-hidden">
        <form onSubmit={handleSearch}>
          <CardHeader className="bg-slate-50">
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <Search className="h-5 w-5 text-primary" />
              Panell de consulta
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 space-y-2">
                <Label htmlFor="tracking-code" className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Codi de seguiment (Tracking Code)</Label>
                <Input
                  id="tracking-code"
                  name="tracking-code"
                  placeholder="Ex: TSK123456789"
                  value={trackingCode}
                  onChange={(e) => setTrackingCode(e.target.value)}
                  className="h-14 text-xl font-mono"
                />
              </div>
              <div className="flex items-end">
                <Button type="submit" disabled={isLoading} className="h-14 px-10 text-xl font-bold bg-primary hover:bg-primary/90 shadow-lg w-full sm:w-auto">
                  {isLoading ? (
                    <Loader className="h-6 w-6 animate-spin mr-2" />
                  ) : (
                    <Search className="h-6 w-6 mr-2" />
                  )}
                  Cercar
                </Button>
              </div>
            </div>
          </CardContent>
        </form>
      </Card>
      
      {isLoading && (
         <div className="flex flex-col items-center justify-center mt-20 space-y-4">
            <div className="relative">
                <div className="h-16 w-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                <Package className="h-6 w-6 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>
            <p className="text-primary font-bold animate-pulse">Sincronitzant dades en temps real...</p>
         </div>
      )}

      {error && (
        <Card className="mt-8 bg-destructive/10 border-destructive/30 text-destructive shadow-lg animate-in fade-in zoom-in-95">
            <CardContent className="flex items-center gap-4 pt-6">
                <AlertCircle className="h-8 w-8" />
                <div>
                    <p className="font-bold text-lg">Error de consulta</p>
                    <p className="text-sm opacity-90">{error}</p>
                </div>
            </CardContent>
        </Card>
      )}

      {shipment && currentStatus && (
        <div className="mt-12 space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <Card className="shadow-2xl overflow-hidden border-none bg-white">
            <div className="bg-primary px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4 text-primary-foreground">
                    <div className="p-2 bg-white/10 rounded-lg">
                        <Package className="h-8 w-8" />
                    </div>
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-70">Enviament Identificat</p>
                        <span className="text-2xl font-black uppercase">REF: {shipment.tracking_code}</span>
                    </div>
                </div>
                <div className="bg-white/15 px-4 py-2 rounded-xl text-white backdrop-blur-sm border border-white/10">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-center">Data Prevista</p>
                    <p className="font-bold text-lg">{shipment.eta}</p>
                </div>
            </div>
            
            <CardContent className="p-8 md:p-12 space-y-12">
              <div className="space-y-8">
                <div className="flex justify-between items-end mb-2">
                    <div>
                        <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mb-1">Estat Logístic</h3>
                        <p className={cn("text-3xl font-black uppercase tracking-tight", currentStatus.textColor)}>{shipment.estat}</p>
                    </div>
                    <span className={cn("px-5 py-2 rounded-2xl text-sm font-black uppercase tracking-widest border-2", currentStatus.textColor, "bg-secondary")}>
                        {currentStatus.value}%
                    </span>
                </div>
                
                <div className="relative pt-4">
                   <div className="h-4 w-full bg-secondary rounded-full overflow-hidden shadow-inner">
                      <div 
                        className={cn("h-full transition-all duration-1500 ease-in-out rounded-full shadow-lg relative", currentStatus.color)}
                        style={{ width: `${currentStatus.value}%` }}
                      >
                        <div className="absolute top-0 right-0 h-full w-8 bg-white/20 skew-x-12 animate-pulse"></div>
                      </div>
                   </div>
                   
                   <div className="flex justify-between mt-8 relative px-2">
                      {[
                        { id: "En magatzem", icon: <Warehouse className="h-6 w-6" />, label: "Magatzem" },
                        { id: "En trànsit", icon: <Truck className="h-6 w-6" />, label: "En Trànsit" },
                        { id: "Lliurat", icon: <CheckCircle className="h-6 w-6" />, label: "Lliurat" }
                      ].map((step) => {
                        const isActive = shipment.estat === step.id || 
                                        (shipment.estat === "Lliurat") || 
                                        (shipment.estat === "En trànsit" && step.id === "En magatzem");
                        return (
                          <div key={step.id} className={cn("flex flex-col items-center gap-3 text-center w-28 transition-all duration-500", isActive ? "scale-110 opacity-100" : "opacity-30")}>
                            <div className={cn("p-4 rounded-2xl shadow-xl border-2 transition-colors", isActive ? "bg-white border-primary text-primary" : "bg-slate-50 border-muted text-muted-foreground")}>
                                {step.icon}
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-widest">{step.label}</span>
                          </div>
                        );
                      })}
                   </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-10 border-t border-slate-100">
                <div className="flex items-start gap-5 p-6 rounded-2xl bg-slate-50/50 hover:bg-slate-50 transition-colors">
                    <div className="p-4 bg-white rounded-xl shadow-sm text-primary">
                        <MapPin className="h-8 w-8" />
                    </div>
                    <div>
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mb-1">Origen de l'Enviament</p>
                        <p className="font-black text-2xl text-primary">{shipment.origen}</p>
                    </div>
                </div>

                <div className="flex items-start gap-5 p-6 rounded-2xl bg-slate-50/50 hover:bg-slate-50 transition-colors">
                    <div className="p-4 bg-white rounded-xl shadow-sm text-primary">
                        <MapPin className="h-8 w-8" />
                    </div>
                    <div>
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mb-1">Destinació Final</p>
                        <p className="font-black text-2xl text-primary">{shipment.destí}</p>
                    </div>
                </div>

                <div className="flex items-start gap-5 md:col-span-2 bg-primary/5 p-8 rounded-3xl border-2 border-primary/10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-5">
                         <Truck className="h-32 w-32" />
                    </div>
                    <div className="p-5 bg-white rounded-2xl shadow-md text-primary z-10">
                        <MapPin className="h-10 w-10" />
                    </div>
                    <div className="flex-1 z-10">
                        <div className="flex items-center gap-3 mb-2">
                             <p className="text-[10px] font-bold text-primary uppercase tracking-[0.3em]">Monitorització GPS en viu</p>
                             <span className="h-3 w-3 rounded-full bg-blue-500 animate-ping"></span>
                        </div>
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Ubicació Actual de la Mercaderia</p>
                        <p className="font-black text-4xl text-primary tracking-tight">{shipment.ubicacio}</p>
                        <div className="flex gap-4 mt-6">
                             <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-muted-foreground">
                                 <Calendar className="h-3 w-3" /> Actualitzat fa 5 minuts
                             </div>
                             <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-blue-600">
                                 <Truck className="h-3 w-3" /> Trànsit segur
                             </div>
                        </div>
                    </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <div className="text-center pb-12">
            <p className="text-muted-foreground text-sm font-medium">
                Problemes amb el seguiment? Contacta amb el nostre <a href="/contacto" className="text-primary font-black hover:underline underline-offset-4">Departament d'Incidències</a>.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
