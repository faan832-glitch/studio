"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { AlertCircle, Loader, Search, CheckCircle, Package, Truck, Warehouse, MapPin, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

type ShipmentData = {
  id: string;
  tracking_code: string;
  origen: string;
  destí: string;
  estat: "En magatzem" | "En trànsit" | "Lliurat";
  ubicacio: string;
  eta: string;
};

const statusConfig = {
  "En magatzem": {
    value: 10,
    color: "bg-muted-foreground",
    textColor: "text-muted-foreground",
    icon: <Warehouse className="h-5 w-5" />,
    label: "En Magatzem"
  },
  "En trànsit": {
    value: 50,
    color: "bg-blue-600",
    textColor: "text-blue-600",
    icon: <Truck className="h-5 w-5" />,
    label: "En Trànsit"
  },
  "Lliurat": {
    value: 100,
    color: "bg-green-600",
    textColor: "text-green-600",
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
      // Fem servir l'API de SheetDB proporcionada
      const response = await fetch(
        `https://sheetdb.io/api/v1/xo457jpdp0sj9/search?tracking_code=${encodeURIComponent(trackingCode)}`
      );
      if (!response.ok) {
        throw new Error("Error en la connexió amb el servidor.");
      }
      const data: ShipmentData[] = await response.json();

      if (data.length > 0) {
        setShipment(data[0]);
      } else {
        setError("Codi no trobat. Si us plau, verifica el codi i torna a intentar-ho.");
      }
    } catch (err) {
      setError("Hi ha hagut un problema en obtenir la informació. Intenta-ho més tard.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="space-y-4 text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl font-headline text-primary">
          Localitza el teu enviament
        </h1>
        <p className="text-muted-foreground md:text-xl max-w-2xl mx-auto">
          Introdueix el teu codi de seguiment per veure l'estat del teu paquet en temps real amb la nostra tecnologia de rastreig avançada.
        </p>
      </div>

      <Card className="shadow-xl border-t-4 border-primary">
        <form onSubmit={handleSearch}>
          <CardHeader>
            <CardTitle className="text-xl">Consulta el teu codi</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 space-y-2">
                <Label htmlFor="tracking-code" className="sr-only">Codi de seguiment</Label>
                <Input
                  id="tracking-code"
                  name="tracking-code"
                  placeholder="Ex: TSK123456789"
                  value={trackingCode}
                  onChange={(e) => setTrackingCode(e.target.value)}
                  className="h-12 text-lg"
                />
              </div>
              <Button type="submit" disabled={isLoading} className="h-12 px-8 text-lg font-semibold">
                {isLoading ? (
                  <Loader className="h-5 w-5 animate-spin mr-2" />
                ) : (
                  <Search className="h-5 w-5 mr-2" />
                )}
                Cercar
              </Button>
            </div>
          </CardContent>
        </form>
      </Card>
      
      {isLoading && (
         <div className="flex flex-col items-center justify-center mt-12 space-y-4">
            <Loader className="h-10 w-10 animate-spin text-primary" />
            <p className="text-muted-foreground font-medium">Connectant amb la base de dades...</p>
         </div>
      )}

      {error && (
        <Card className="mt-8 bg-destructive/5 border-destructive/20 text-destructive shadow-md">
            <CardContent className="flex items-center gap-3 pt-6">
                <AlertCircle className="h-6 w-6" />
                <p className="font-semibold text-lg">{error}</p>
            </CardContent>
        </Card>
      )}

      {shipment && (
        <div className="mt-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Card className="shadow-xl overflow-hidden border-none">
            <div className="bg-primary px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-3 text-primary-foreground">
                    <Package className="h-6 w-6" />
                    <span className="text-xl font-bold uppercase tracking-wider">Codi: {shipment.tracking_code}</span>
                </div>
                <div className="bg-white/20 px-3 py-1 rounded-full text-white text-sm font-medium">
                    Referència ID: {shipment.id}
                </div>
            </div>
            
            <CardContent className="p-8 space-y-10">
              {/* Timeline Visual */}
              <div className="space-y-6">
                <div className="flex justify-between items-center mb-2">
                    <h3 className="font-bold text-lg text-primary uppercase">Estat actual: {shipment.estat}</h3>
                    <span className={cn("px-4 py-1 rounded-full text-sm font-bold uppercase", statusConfig[shipment.estat]?.textColor, "bg-secondary")}>
                        {Math.round(statusConfig[shipment.estat]?.value || 0)}% COMPLETAT
                    </span>
                </div>
                
                <div className="relative pt-2">
                   <div className="h-3 w-full bg-secondary rounded-full overflow-hidden">
                      <div 
                        className={cn("h-full transition-all duration-1000 ease-out rounded-full", statusConfig[shipment.estat]?.color)}
                        style={{ width: `${statusConfig[shipment.estat]?.value}%` }}
                      />
                   </div>
                   
                   <div className="flex justify-between mt-6 relative">
                      <div className={cn("flex flex-col items-center gap-2 text-center w-24", shipment.estat === "En magatzem" || shipment.estat === "En trànsit" || shipment.estat === "Lliurat" ? "opacity-100" : "opacity-30")}>
                        <div className={cn("p-3 rounded-full shadow-sm border-2", shipment.estat === "En magatzem" || shipment.estat === "En trànsit" || shipment.estat === "Lliurat" ? "bg-white border-primary text-primary" : "bg-secondary border-muted text-muted-foreground")}>
                            <Warehouse className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-bold uppercase tracking-tighter">En magatzem</span>
                      </div>

                      <div className={cn("flex flex-col items-center gap-2 text-center w-24", shipment.estat === "En trànsit" || shipment.estat === "Lliurat" ? "opacity-100" : "opacity-30")}>
                        <div className={cn("p-3 rounded-full shadow-sm border-2", shipment.estat === "En trànsit" || shipment.estat === "Lliurat" ? "bg-white border-blue-600 text-blue-600" : "bg-secondary border-muted text-muted-foreground")}>
                            <Truck className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-bold uppercase tracking-tighter">En trànsit</span>
                      </div>

                      <div className={cn("flex flex-col items-center gap-2 text-center w-24", shipment.estat === "Lliurat" ? "opacity-100" : "opacity-30")}>
                        <div className={cn("p-3 rounded-full shadow-sm border-2", shipment.estat === "Lliurat" ? "bg-white border-green-600 text-green-600" : "bg-secondary border-muted text-muted-foreground")}>
                            <CheckCircle className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-bold uppercase tracking-tighter">Lliurat</span>
                      </div>
                   </div>
                </div>
              </div>
              
              {/* Grid de detalls */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-border">
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg text-primary">
                        <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Ruta del enviament</p>
                        <p className="font-bold text-lg text-primary">{shipment.origen} <span className="text-muted-foreground font-normal">→</span> {shipment.destí}</p>
                    </div>
                </div>

                <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg text-primary">
                        <Calendar className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Data prevista (ETA)</p>
                        <p className="font-bold text-lg text-primary">{shipment.eta}</p>
                    </div>
                </div>

                <div className="flex items-start gap-4 md:col-span-2 bg-secondary/30 p-4 rounded-xl border border-primary/5">
                    <div className="p-3 bg-white rounded-lg shadow-sm text-primary">
                        <MapPin className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Ubicació actual del paquet</p>
                        <p className="font-bold text-xl text-primary">{shipment.ubicacio}</p>
                        <p className="text-sm text-muted-foreground mt-1 flex items-center gap-1">
                           <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
                           Actualitzat en temps real fa pocs minuts
                        </p>
                    </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <div className="text-center">
            <p className="text-muted-foreground text-sm">
                Tens problemes amb el seguiment? Contacta amb el nostre <a href="/contacto" className="text-primary font-bold hover:underline">servei d'atenció al client</a>.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
