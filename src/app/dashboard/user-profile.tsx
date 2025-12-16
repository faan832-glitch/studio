"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Building, LogOut, User } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export function UserProfile() {
  const [userName, setUserName] = useState<string | null>(null);
  const [userCompany, setUserCompany] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const name = localStorage.getItem("userName");
    const company = localStorage.getItem("userCompany");

    if (name && company) {
      setUserName(name);
      setUserCompany(company);
    } else {
      // Si no hi ha dades, redirigir al login
      router.push("/login");
    }
    setIsLoading(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("userName");
    localStorage.removeItem("userCompany");
    router.push("/login");
  };

  if (isLoading) {
    return (
       <Card className="mx-auto max-w-2xl shadow-lg">
        <CardHeader className="items-center text-center">
            <Skeleton className="h-24 w-24 rounded-full" />
            <div className="space-y-2 mt-4">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-5 w-32" />
            </div>
        </CardHeader>
        <CardContent className="space-y-6 text-center">
            <Skeleton className="h-10 w-full" />
        </CardContent>
    </Card>
    );
  }

  return (
    <Card className="mx-auto max-w-2xl shadow-lg">
      <CardHeader className="items-center text-center">
        <Avatar className="h-24 w-24 mb-4">
          <AvatarImage src={`https://avatar.vercel.sh/${userName}.png`} alt={userName || "User"} />
          <AvatarFallback>
            {userName ? userName.charAt(0).toUpperCase() : <User />}
          </AvatarFallback>
        </Avatar>
        <CardTitle className="text-3xl">{userName}</CardTitle>
        <CardDescription className="flex items-center gap-2 text-lg">
            <Building className="h-5 w-5 text-muted-foreground" />
            <span>{userCompany}</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 text-center">
        <p className="text-muted-foreground">Benvingut al teu panell de control privat.</p>
        <Button onClick={handleLogout} variant="outline" className="w-full max-w-xs mx-auto">
          <LogOut className="mr-2 h-4 w-4" />
          Tancar Sessió
        </Button>
      </CardContent>
    </Card>
  );
}
