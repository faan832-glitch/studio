
import Link from "next/link";
import { Linkedin, Twitter, Facebook, Mail } from "lucide-react";
import { Logo } from "./icons";

const quickLinks = [
  { name: "Inici", href: "/" },
  { name: "Serveis", href: "/servicios" },
  { name: "Rutes", href: "/rutas" },
  { name: "Blog", href: "/blog" },
  { name: "Nosaltres", href: "/nosotros" },
  { name: "Contacte", href: "/contacto" },
];

const legalLinks = [
  { name: "Polítiques i termes", href: "#" },
  { name: "Avís de privacitat", href: "#" },
  { name: "Llicències i certificacions", href: "#" },
];

export function Footer() {
  return (
    <footer className="w-full bg-secondary border-t">
      <div className="container px-4 md:px-6 py-12">
        <div className="grid gap-8 grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-1 space-y-4">
            <Link href="/" className="flex items-center">
              <Logo />
            </Link>
            <p className="text-sm text-muted-foreground font-medium">
              Transport ràpid, segur i confiable per a les teves mercaderies.
            </p>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
               <Mail className="h-3 w-3" />
               <a 
                href="mailto:faan832@vidalibarraquer.net" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors break-all"
               >
                 faan832@vidalibarraquer.net
               </a>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-primary font-headline">Navegació</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-primary font-headline">Legal</h3>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-primary font-headline">Segueix-nos</h3>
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
          <p>&copy; {new Date().getFullYear()} TRANSANKOURI. Tots els drets reservats.</p>
          <p className="mt-1 opacity-50 font-bold uppercase tracking-widest text-[10px]">ver. 1.2, actualitzat desembre 2025</p>
        </div>
      </div>
    </footer>
  );
}
