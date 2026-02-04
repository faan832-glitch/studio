
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Building, LogOut, User, LayoutDashboard, Package, Clock, ShieldCheck, UserCircle, FileText, ArrowRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";

export function UserProfile() {
  const [nom, setNom] = useState<string | null>(null);
  const [usuari, setUsuari] = useState<string | null>(null);
  const [empresa, setEmpresa] = useState<string | null>(null);
  const [rol, setRol] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const savedNom = localStorage.getItem("nom");
    const savedUsuari = localStorage.getItem("usuari");
    const savedEmpresa = localStorage.getItem("empresa");
    const savedRol = localStorage.getItem("rol");

    if (savedUsuari) {
      setNom(savedNom);
      setUsuari(savedUsuari);
      setEmpresa(savedEmpresa || "Empresa no especificada");
      setRol(savedRol);
      setIsLoading(false);
    } else {
      router.push("/login");
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.clear();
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
              <AvatarImage src={`https://avatar.vercel.sh/${usuari}.png`} alt={usuari || "User"} />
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
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-600">Sessió Activa</span>
            </div>
            <CardTitle className="text-4xl font-black tracking-tight text-primary">
              Benvingut, <span className="text-blue-600">{usuari}</span>
            </CardTitle>
            <div className="flex flex-col gap-1 mt-2">
              <CardDescription className="flex items-center justify-center sm:justify-start gap-2 text-lg font-bold text-slate-600">
                <UserCircle className="h-5 w-5" />
                <span>Nom complet: {nom}</span>
              </CardDescription>
              <CardDescription className="flex items-center justify-center sm:justify-start gap-2 text-md font-medium text-slate-500">
                <Building className="h-4 w-4" />
                <span>{empresa}</span>
              </CardDescription>
            </div>
          </div>
          <Button onClick={handleLogout} variant="destructive" className="font-black px-8 h-12 shadow-lg transition-all hover:scale-105">
            <LogOut className="mr-2 h-5 w-5" />
            Sortir
          </Button>
        </CardHeader>

        <CardContent className="p-8 sm:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link href="/tracking" className="p-6 rounded-2xl bg-slate-50 border-2 border-slate-100 group hover:border-primary/20 transition-all">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-white rounded-xl shadow-sm text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Package className="h-6 w-6" />
                </div>
                <h3 className="font-black text-lg">Enviaments</h3>
              </div>
              <p className="text-muted-foreground text-sm">Consulta l'estat i l'historial complet dels teus transports.</p>
              <div className="mt-4 flex items-center text-xs font-black text-primary uppercase tracking-widest">
                Anar-hi <ArrowRight className="ml-2 h-3 w-3" />
              </div>
            </Link>

            <Link href="/documents" className="p-6 rounded-2xl bg-slate-50 border-2 border-slate-100 group hover:border-primary/20 transition-all">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-white rounded-xl shadow-sm text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <FileText className="h-6 w-6" />
                </div>
                <h3 className="font-black text-lg">Facturació</h3>
              </div>
              <p className="text-muted-foreground text-sm">Gestiona i descarrega les teves factures fiscals en format PDF.</p>
              <div className="mt-4 flex items-center text-xs font-black text-primary uppercase tracking-widest">
                Anar-hi <ArrowRight className="ml-2 h-3 w-3" />
              </div>
            </Link>

            <div className="p-6 rounded-2xl bg-slate-50 border-2 border-slate-100 group hover:border-primary/20 transition-all cursor-pointer">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-white rounded-xl shadow-sm text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Clock className="h-6 w-6" />
                </div>
                <h3 className="font-black text-lg">Incidències</h3>
              </div>
              <p className="text-muted-foreground text-sm">Reporta qualsevol anomalia en el teu servei logístic ràpidament.</p>
            </div>
          </div>
          
          <div className="mt-12 p-8 rounded-3xl bg-primary/5 border-2 border-primary/10 flex flex-col md:flex-row items-center gap-8">
            <div className="p-6 bg-white rounded-2xl shadow-md text-primary">
              <LayoutDashboard className="h-10 w-10" />
            </div>
            <div className="text-center md:text-left space-y-2">
              <h3 className="text-2xl font-black text-primary">Àrea de Gestió Integral</h3>
              <p className="text-muted-foreground font-medium max-w-md">
                Des d'aquí pots accedir a tota la informació logística exclusiva de la teva empresa de forma segura.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
