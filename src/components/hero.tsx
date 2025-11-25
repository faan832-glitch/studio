"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { MoveRight } from "lucide-react";

const heroImage = PlaceHolderImages.find((img) => img.id === "hero-truck");

export function Hero() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const sectionId = href.substring(1);
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full h-[80vh] min-h-[500px] max-h-[720px] flex items-center justify-center text-center text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover -z-10"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/50 -z-10" />
      <div className="container px-4 md:px-6 z-10 animate-fade-in-up">
        <div className="max-w-4xl mx-auto space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl font-headline">
            Transporte rápido, seguro y confiable
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-neutral-200">
            Soluciones de logística para empresas y particulares en todo el país.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
              asChild
            >
              <Link href="#cotizar" onClick={(e) => handleScroll(e, '#cotizar')}>
                Solicitar envío
                <MoveRight className="ml-2" />
              </Link>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <Link href="#seguimiento" onClick={(e) => handleScroll(e, '#seguimiento')}>
                Seguimiento del paquete
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
