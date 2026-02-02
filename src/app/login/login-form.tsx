
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, Loader, LogIn } from "lucide-react";

type UserData = {
  usuari: string;
  password: string;
  nom: string;
  empresa: string;
  rol: string;
};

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
      const encodedUsername = encodeURIComponent(username.trim());
      const encodedPassword = encodeURIComponent(password.trim());
      
      // Fem servir l'ID de l'API correcte (652i6tgub4wya) i busquem a la pestanya 'usuaris'
      // L'API de SheetDB retorna un array amb les files que coincideixen amb els paràmetres
      const response = await fetch(
        `https://sheetdb.io/api/v1/652i6tgub4wya/search?sheet=usuaris&usuari=${encodedUsername}&password=${encodedPassword}`
      );
      
      if (!response.ok) {
        throw new Error("Error en la connexió amb el servidor.");
      }
      
      const data: UserData[] = await response.json();

      // Si data és un array amb almenys un element, les dades són correctes
      if (Array.isArray(data) && data.length > 0) {
        const user = data[0];
        
        // Guardem les dades al localStorage per identificar l'usuari a les altres pàgines
        localStorage.setItem("userName", user.nom);
        localStorage.setItem("userCompany", user.empresa);
        
        // Redirigim al dashboard privat
        router.push("/dashboard");
      } else {
        setError("Dades incorrectes. Si us plau, verifica les teves credencials.");
      }
    } catch (err) {
      setError("Hi ha hagut un problema durant l'inici de sessió. Intenta-ho més tard.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full">
      <Card className="shadow-2xl border-t-4 border-primary">
        <form onSubmit={handleLogin}>
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold">Inicia Sessió</CardTitle>
            <CardDescription>Accedeix a la teva àrea privada de client.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Usuari</Label>
              <Input
                id="username"
                name="username"
                placeholder="El teu nom d'usuari"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Contrasenya</Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="La teva contrasenya"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-11"
              />
            </div>
             <Button type="submit" disabled={isLoading} className="w-full h-11 text-lg font-bold bg-primary hover:bg-primary/90 shadow-md">
              {isLoading ? (
                <>
                  <Loader className="mr-2 h-5 w-5 animate-spin" /> Verificant...
                </>
              ) : (
                <>
                  <LogIn className="mr-2 h-5 w-5" /> Entrar
                </>
              )}
            </Button>
          </CardContent>
        </form>
      </Card>
      
      {error && (
        <Card className="mt-6 bg-destructive/10 border-destructive/30 text-destructive-foreground animate-in fade-in slide-in-from-top-2">
          <CardHeader className="flex-row items-center gap-3 py-3">
            <AlertCircle className="h-6 w-6 text-destructive" />
            <CardTitle className="text-destructive text-sm font-bold uppercase tracking-wider">Error d'accés</CardTitle>
          </CardHeader>
          <CardContent className="pb-4 pt-0">
            <p className="text-sm font-medium">{error}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
