"use client";

import { Frown } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex flex-1 flex-col items-center justify-center bg-secondary text-center px-4 py-12">
        <div className="flex flex-col items-center gap-4 max-w-md">
          <Frown className="h-32 w-32 text-primary" />
          <h1 className="text-9xl font-extrabold tracking-tighter text-primary font-headline">404</h1>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
            Página no encontrada
          </h2>
          <p className="text-muted-foreground md:text-lg">
            Lo sentimos, no pudimos encontrar la página que estás buscando. Puede que haya sido movida o eliminada.
          </p>
          <Button asChild size="lg" className="mt-4 bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="/">Volver al Inicio</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
