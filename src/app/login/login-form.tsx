"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, Loader, LogIn } from "lucide-react";

type UserData = {
  nom: string;
  empresa: string;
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
      const encodedUsername = encodeURIComponent(username);
      const encodedPassword = encodeURIComponent(password);
      const response = await fetch(
        `https://sheetdb.io/api/v1/fhhygs9kd6fhi/search?sheet=usuaris&nom_usuari=${encodedUsername}&contrasenya=${encodedPassword}`
      );
      if (!response.ok) {
        throw new Error("Error en la connexió amb el servidor.");
      }
      const data: UserData[] = await response.json();

      if (data.length > 0) {
        const user = data[0];
        localStorage.setItem("userName", user.nom);
        localStorage.setItem("userCompany", user.empresa);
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
    <div>
      <Card className="shadow-lg">
        <form onSubmit={handleLogin}>
          <CardHeader>
            <CardTitle>Inicia Sessió</CardTitle>
            <CardDescription>Accedeix a la teva àrea privada.</CardDescription>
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
              />
            </div>
             <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Loader className="mr-2 h-4 w-4 animate-spin" /> Verificant...
                </>
              ) : (
                <>
                  <LogIn className="mr-2 h-4 w-4" /> Entrar
                </>
              )}
            </Button>
          </CardContent>
        </form>
      </Card>
      
      {error && (
        <Card className="mt-4 bg-destructive/10 border-destructive text-destructive-foreground">
          <CardHeader className="flex-row items-center gap-2 pb-2">
            <AlertCircle className="h-5 w-5 text-destructive" />
            <CardTitle className="text-destructive text-base">Error d'accés</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <p>{error}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
