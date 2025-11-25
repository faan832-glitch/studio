"use client";

import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

const businessFeatures = [
  { name: "Tarifas especiales por volumen" },
  { name: "Contratos mensuales y anuales" },
  { name: "Transporte dedicado y personalizado" },
  { name: "Portal privado para gestión de clientes" },
  { name: "Facturación automática y reportes" },
  { name: "Soporte prioritario y gestor de cuenta" },
];

export function ForBusiness() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const sectionId = href.substring(1);
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Soluciones para Empresas</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
              Tu socio logístico de confianza
            </h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
              Ofrecemos soluciones logísticas integrales diseñadas para optimizar la cadena de suministro de tu empresa, reducir costos y mejorar la eficiencia.
            </p>
            <ul className="grid gap-4 py-4">
              {businessFeatures.map((feature) => (
                <li key={feature.name} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  <span className="font-medium">{feature.name}</span>
                </li>
              ))}
            </ul>
             <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
                <Link href="#contacto" onClick={(e) => handleScroll(e, '#contacto')}>Contactar a un asesor</Link>
             </Button>
          </div>
          <div className="flex items-center justify-center">
            <div className="w-full max-w-md p-8 bg-background rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold text-center mb-6">Conviértete en Socio</h3>
                <p className="text-center text-muted-foreground mb-6">
                Descubre cómo nuestras soluciones pueden impulsar tu negocio. Contáctanos para una consulta gratuita.
                </p>
                <div className="text-center">
                     <p className="text-4xl font-extrabold text-primary">15% OFF</p>
                     <p className="text-muted-foreground mt-2">En tu primer mes de contrato de transporte dedicado.</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
