
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, Loader, LogIn } from "lucide-react";

export function LoginForm() {
  const [usuariInput, setUsuariInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!usuariInput || !passwordInput) {
      setError("Cal introduir usuari i contrasenya.");
      return;
    }
    setIsLoading(true);
    setError(null);

    try {
      const apiId = "652i6tgub4wya";
      const url = `https://sheetdb.io/api/v1/${apiId}?sheet=usuaris`;
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) throw new Error(`Error de servidor: ${response.status}`);
      
      const dades = await response.json();

      if (!Array.isArray(dades)) {
        throw new Error("L'API no ha retornat un format vàlid.");
      }

      // Busquem coincidència exacta amb usuari i password segons els noms de columna de l'Excel
      const usuariTrobat = dades.find(
        (fila: any) => 
          String(fila.usuari).trim() === String(usuariInput).trim() && 
          String(fila.password).trim() === String(passwordInput).trim()
      );

      if (usuariTrobat) {
        // Guardem les dades exactes segons l'estructura real del teu Excel
        localStorage.setItem("usuari", usuariTrobat.usuari);
        localStorage.setItem("nom", usuariTrobat.nom);
        localStorage.setItem("empresa", usuariTrobat.empresa);
        localStorage.setItem("rol", usuariTrobat.rol);
        
        // Redirigir al dashboard
        router.push("/dashboard");
      } else {
        setError("Dades incorrectes. Verifica l'usuari i la contrasenya.");
      }
    } catch (err: any) {
      console.error("Login Error:", err);
      setError(`Error d'accés: ${err.message || "Problema de connexió"}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full">
      <Card className="shadow-2xl border-t-4 border-primary bg-white/95 backdrop-blur">
        <form onSubmit={handleLogin}>
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-black text-primary">Inicia Sessió</CardTitle>
            <CardDescription className="font-medium text-slate-500">Accedeix a la teva àrea de client.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="usuari" className="font-bold uppercase text-[10px] tracking-widest text-slate-400">Usuari</Label>
              <Input
                id="usuari"
                placeholder="Ex: Àngel"
                value={usuariInput}
                onChange={(e) => setUsuariInput(e.target.value)}
                required
                className="h-12 border-2 focus:border-primary transition-all text-primary font-bold"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="font-bold uppercase text-[10px] tracking-widest text-slate-400">Contrasenya</Label>
              <Input
                id="password"
                type="password"
                placeholder="La teva contrasenya"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                required
                className="h-12 border-2 focus:border-primary transition-all text-primary font-bold"
              />
            </div>
             <Button type="submit" disabled={isLoading} className="w-full h-12 text-lg font-black bg-primary hover:bg-primary/90 shadow-xl mt-4 transition-all hover:scale-[1.02]">
              {isLoading ? (
                <>
                  <Loader className="mr-2 h-5 w-5 animate-spin" /> Verificant...
                </>
              ) : (
                <>
                  <LogIn className="mr-2 h-5 w-5" /> Entrar al Panell
                </>
              )}
            </Button>
          </CardContent>
        </form>
      </Card>
      
      {error && (
        <div className="mt-6 p-4 rounded-xl bg-destructive/10 border-2 border-destructive/30 text-destructive animate-in fade-in slide-in-from-top-2 flex items-center gap-3">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <p className="text-sm font-black uppercase tracking-tight">{error}</p>
        </div>
      )}
    </div>
  );
}
