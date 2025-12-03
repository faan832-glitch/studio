import Link from "next/link";
import { Rocket, Linkedin, Twitter, Facebook } from "lucide-react";

const quickLinks = [
  { name: "Servicios", href: "/servicios" },
  { name: "Rutas", href: "/rutas" },
  { name: "Flota", href: "/flota" },
  { name: "Nosotros", href: "/nosotros" },
  { name: "Blog", href: "/blog" },
];

const legalLinks = [
  { name: "Políticas y términos", href: "#" },
  { name: "Aviso de privacidad", href: "#" },
  { name: "Licencias y certificaciones", href: "#" },
];

export function Footer() {
  return (
    <footer className="w-full bg-secondary border-t">
      <div className="container px-4 md:px-6 py-12">
        <div className="grid gap-8 grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-1 space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Rocket className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">transankouri</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Transporte rápido, seguro y confiable.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Navegación</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Síguenos</h3>
            <div className="flex gap-4">
              <Link href="#" aria-label="LinkedIn">
                <Linkedin className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
              <Link href="#" aria-label="Twitter">
                <Twitter className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
              <Link href="#" aria-label="Facebook">
                <Facebook className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
            </div>
          </div>
        </div>
        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} transankouri. Todos los derechos reservados.</p>
          <p>ver. 1.0, data 2 de desembre 2025</p>
        </div>
      </div>
    </footer>
  );
}
