"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, Loader, LogIn } from "lucide-react";

export function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      setError("Cal introduir usuari i contrasenya.");
      return;
    }
    setIsLoading(true);
    setError(null);

    try {
      const apiId = "652i6tgub4wya";
      // Consultant la pestanya usuaris
      const url = `https://sheetdb.io/api/v1/${apiId}?sheet=usuaris`;
      
      const response = await fetch(url);
      if (!response.ok) throw new Error("Error en la connexió");
      
      const dades = await response.json();

      // Busquem coincidència exacta amb usuari i password
      const usuariTrobat = dades.find(
        (fila: any) => fila.usuari === username && fila.password === password
      );

      if (usuariTrobat) {
        // Guardem les dades exactes segons l'Excel: usuari, password, nom, empresa, rol
        localStorage.setItem("nom", usuariTrobat.nom);
        localStorage.setItem("empresa", usuariTrobat.empresa);
        localStorage.setItem("rol", usuariTrobat.rol);
        localStorage.setItem("usuari", usuariTrobat.usuari);
        
        router.push("/dashboard");
      } else {
        setError("Dades incorrectes. Verifica l'usuari i la contrasenya.");
      }
    } catch (err) {
      setError("Hi ha hagut un problema amb l'accés. Intenta-ho més tard.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full">
      <Card className="shadow-2xl border-t-4 border-primary bg-white/95 backdrop-blur">
        <form onSubmit={handleLogin}>
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-black">Inicia Sessió</CardTitle>
            <CardDescription className="font-medium">Accedeix a la teva àrea privada de client.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username" className="font-bold uppercase text-[10px] tracking-widest text-muted-foreground">Usuari</Label>
              <Input
                id="username"
                placeholder="Ex: Àngel"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="h-12 border-2 focus:border-primary transition-all"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="font-bold uppercase text-[10px] tracking-widest text-muted-foreground">Contrasenya</Label>
              <Input
                id="password"
                type="password"
                placeholder="La teva contrasenya"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-12 border-2 focus:border-primary transition-all"
              />
            </div>
             <Button type="submit" disabled={isLoading} className="w-full h-12 text-lg font-black bg-primary hover:bg-primary/90 shadow-xl mt-4">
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