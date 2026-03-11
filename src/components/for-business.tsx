"use client";

import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

const businessFeatures = [
  { name: "Tarifes especials per volum" },
  { name: "Contractes mensuals i anuals" },
  { name: "Transport dedicat i personalitzat" },
  { name: "Portal privat per a gestió de clients" },
  { name: "Facturació automàtica i informes" },
  { name: "Suport prioritari i gestor de compte" },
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
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Solucions per a empreses</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
              El teu soci logístic de confiança
            </h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
              Oferim solucions logístiques integrals dissenyades per optimitzar la cadena de subministrament de la teva empresa, reduir costos i millorar l'eficiència.
            </p>
            <ul className="grid gap-4 py-4">
              {businessFeatures.map((feature) => (
                <li key={feature.name} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  <span className="font-medium">{feature.name}</span>
                </li>
              ))}
            </ul>
             <Button size="lg" className="bg-primary text-white hover:bg-primary/90" asChild>
                <Link href="#contacto" onClick={(e) => handleScroll(e, '#contacto')}>Contactar amb un assessor</Link>
             </Button>
          </div>
          <div className="flex items-center justify-center">
            <div className="w-full max-w-md p-8 bg-background rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold text-center mb-6">Fes-te soci</h3>
                <p className="text-center text-muted-foreground mb-6">
                Descobreix com les nostres solucions poden impulsar el teu negoci. Contacta'ns per a una consulta gratuïta.
                </p>
                <div className="text-center">
                     <p className="text-4xl font-extrabold text-primary">15% DTE</p>
                     <p className="text-muted-foreground mt-2">En el teu primer mes de contracte de transport dedicat.</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
