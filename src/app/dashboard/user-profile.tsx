
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Building, LogOut, User, LayoutDashboard, Package, Clock, ShieldCheck } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export function UserProfile() {
  const [userName, setUserName] = useState<string | null>(null);
  const [userCompany, setUserCompany] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Comprovem si hi ha dades al localStorage
    const name = localStorage.getItem("userName");
    const company = localStorage.getItem("userCompany");

    if (name) {
      setUserName(name);
      setUserCompany(company || "Empresa no especificada");
      setIsLoading(false);
    } else {
      // Si no hi ha dades, redirigir al login immediatament
      router.push("/login");
    }
  }, [router]);

  const handleLogout = () => {
    // Esborrar dades i sortir
    localStorage.removeItem("userName");
    localStorage.removeItem("userCompany");
    router.push("/login");
  };

  if (isLoading) {
    return (
       <Card className="mx-auto max-w-4xl shadow-2xl border-none">
        <CardHeader className="items-center text-center pb-8 border-b">
            <Skeleton className="h-24 w-24 rounded-full" />
            <div className="space-y-3 mt-6">
                <Skeleton className="h-10 w-64" />
                <Skeleton className="h-6 w-40 mx-auto" />
            </div>
        </CardHeader>
        <CardContent className="p-8 space-y-6">
            <Skeleton className="h-20 w-full rounded-xl" />
            <Skeleton className="h-20 w-full rounded-xl" />
        </CardContent>
    </Card>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <Card className="mx-auto max-w-4xl shadow-2xl overflow-hidden border-none bg-white">
        <div className="bg-primary h-32 w-full relative">
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 sm:left-12 sm:translate-x-0">
                <Avatar className="h-32 w-32 border-4 border-white shadow-xl">
                  <AvatarImage src={`https://avatar.vercel.sh/${userName}.png`} alt={userName || "User"} />
                  <AvatarFallback className="bg-slate-200">
                    <User className="h-12 w-12 text-slate-400" />
                  </AvatarFallback>
                </Avatar>
            </div>
        </div>
        
        <CardHeader className="pt-16 pb-8 border-b px-8 sm:px-12 text-center sm:text-left flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
                <ShieldCheck className="h-5 w-5 text-emerald-600" />
                <span className="text-xs font-black uppercase tracking-widest text-emerald-600">Sessió Segura</span>
            </div>
            <CardTitle className="text-3xl font-black tracking-tight text-primary">
                Benvingut a la teva zona privada, <span className="text-blue-600">{userName}</span>
            </CardTitle>
            <CardDescription className="flex items-center justify-center sm:justify-start gap-2 text-xl font-bold text-slate-500">
                <Building className="h-5 w-5" />
                <span>{userCompany}</span>
            </CardDescription>
          </div>
          <Button onClick={handleLogout} variant="destructive" className="font-black px-8 h-12 shadow-lg transition-all hover:scale-105">
            <LogOut className="mr-2 h-5 w-5" />
            Sortir
          </Button>
        </CardHeader>

        <CardContent className="p-8 sm:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-slate-50 border-2 border-slate-100 group hover:border-primary/20 transition-all cursor-pointer">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-white rounded-xl shadow-sm text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                            <Package className="h-6 w-6" />
                        </div>
                        <h3 className="font-black text-lg">Els meus enviaments</h3>
                    </div>
                    <p className="text-muted-foreground text-sm">Gestiona i consulta l'historial complet dels teus transports realitzats.</p>
                </div>

                <div className="p-6 rounded-2xl bg-slate-50 border-2 border-slate-100 group hover:border-primary/20 transition-all cursor-pointer">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-white rounded-xl shadow-sm text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                            <Clock className="h-6 w-6" />
                        </div>
                        <h3 className="font-black text-lg">Enviaments actius</h3>
                    </div>
                    <p className="text-muted-foreground text-sm">Consulta l'estat en temps real de les mercaderies que estan actualment en ruta.</p>
                </div>
            </div>
            
            <div className="mt-12 p-8 rounded-3xl bg-primary/5 border-2 border-primary/10 flex flex-col md:flex-row items-center gap-8">
                <div className="p-6 bg-white rounded-2xl shadow-md text-primary">
                    <LayoutDashboard className="h-10 w-10" />
                </div>
                <div className="text-center md:text-left space-y-2">
                    <h3 className="text-2xl font-black text-primary">Àrea de Gestió Integral</h3>
                    <p className="text-muted-foreground font-medium max-w-md">
                        Aquest és el teu panell privat. Des d'aquí pots accedir a tota la informació logística exclusiva de la teva empresa.
                    </p>
                </div>
            </div>
        </CardContent>
      </Card>
      
      <div className="text-center pb-12">
        <p className="text-slate-400 text-sm font-medium">
            Necessites ajuda amb el teu compte? <a href="/contacto" className="text-primary font-black hover:underline underline-offset-4">Contacta amb el teu gestor</a>.
        </p>
      </div>
    </div>
  );
}
