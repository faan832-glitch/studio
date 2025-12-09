"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { AlertCircle, Loader, Search, CheckCircle, Package, Truck, Warehouse } from "lucide-react";

type ShipmentData = {
  id: string;
  tracking_code: string;
  origen: string;
  destí: string;
  estat: "En magatzem" | "En trànsit" | "Lliurat";
  ubicacio_actual: string;
  eta: string;
};

const statusConfig = {
  "En magatzem": {
    value: 10,
    color: "bg-gray-400",
    icon: <Warehouse className="h-5 w-5" />,
    label: "En Magatzem"
  },
  "En trànsit": {
    value: 50,
    color: "bg-primary",
    icon: <Truck className="h-5 w-5" />,
    label: "En Trànsit"
  },
  "Lliurat": {
    value: 100,
    color: "bg-green-500",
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
      const response = await fetch(
        `https://sheetdb.io/api/v1/iz2cgbucf3rzs/search?tracking_code=${trackingCode}`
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
    <div className="mx-auto max-w-2xl">
      <div className="space-y-4 text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl font-headline">
          Localitza el teu enviament
        </h1>
        <p className="text-muted-foreground md:text-xl">
          Introdueix el teu codi de seguiment per veure l'estat del teu paquet en temps real.
        </p>
      </div>

      <Card className="shadow-lg">
        <form onSubmit={handleSearch}>
          <CardHeader>
            <CardTitle>Codi de Seguiment</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="tracking-code">El teu codi</Label>
              <div className="flex gap-2">
                <Input
                  id="tracking-code"
                  name="tracking-code"
                  placeholder="Ex: TSK123456789"
                  value={trackingCode}
                  onChange={(e) => setTrackingCode(e.target.value)}
                />
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? (
                    <Loader className="h-5 w-5 animate-spin" />
                  ) : (
                    <Search className="h-5 w-5" />
                  )}
                  <span className="ml-2 hidden sm:inline">Cercar</span>
                </Button>
              </div>
            </div>
          </CardContent>
        </form>
      </Card>
      
      {isLoading && (
         <div className="flex justify-center mt-8">
            <Loader className="h-8 w-8 animate-spin text-primary" />
         </div>
      )}

      {error && (
        <Card className="mt-8 bg-destructive/10 border-destructive text-destructive-foreground">
            <CardHeader className="flex-row items-center gap-2">
                <AlertCircle className="h-5 w-5 text-destructive" />
                <CardTitle className="text-destructive">Error</CardTitle>
            </CardHeader>
            <CardContent>
                <p>{error}</p>
            </CardContent>
        </Card>
      )}

      {shipment && (
        <Card className="mt-8 shadow-lg animate-in fade-in-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Package className="h-6 w-6 text-primary"/>
              <span>Detalls de l'Enviament: #{shipment.tracking_code}</span>
            </CardTitle>
            <CardDescription>Informació actualitzada sobre el teu paquet.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="font-medium">Estat de l'enviament</div>
              <div className="relative">
                 <Progress value={statusConfig[shipment.estat]?.value || 0} className={`h-3 ${statusConfig[shipment.estat]?.color}`} />
                 <div className="flex justify-between text-xs text-muted-foreground mt-2">
                   <div className={`flex items-center gap-1 ${shipment.estat === 'En magatzem' ? 'font-bold' : ''}`}>
                      <Warehouse className="h-4 w-4" />
                      <span>En magatzem</span>
                    </div>
                    <div className={`flex items-center gap-1 ${shipment.estat === 'En trànsit' ? 'font-bold' : ''}`}>
                      <Truck className="h-4 w-4" />
                      <span>En trànsit</span>
                    </div>
                    <div className={`flex items-center gap-1 ${shipment.estat === 'Lliurat' ? 'font-bold' : ''}`}>
                      <CheckCircle className="h-4 w-4" />
                      <span>Lliurat</span>
                    </div>
                 </div>
              </div>
              <div className="flex items-center gap-2 font-semibold text-lg">
                {statusConfig[shipment.estat]?.icon}
                <span>{statusConfig[shipment.estat]?.label}</span>
              </div>
            </div>
            
            <div className="border-t pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                    <p className="font-semibold text-base">Origen</p>
                    <p className="text-muted-foreground">{shipment.origen}</p>
                </div>
                <div>
                    <p className="font-semibold text-base">Destí</p>
                    <p className="text-muted-foreground">{shipment.destí}</p>
                </div>
                <div>
                    <p className="font-semibold text-base">Data prevista (ETA)</p>
                    <p className="text-muted-foreground">{shipment.eta}</p>
                </div>
                <div>
                    <p className="font-semibold text-base">Ubicació actual</p>
                    <p className="text-muted-foreground">{shipment.ubicacio_actual}</p>
                </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
