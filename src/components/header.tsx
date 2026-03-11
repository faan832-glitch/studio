
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, UserCircle } from "lucide-react";
import React from "react";
import { usePathname } from 'next/navigation';
import { Logo } from "./icons";
import { Separator } from "@/components/ui/separator";

const navLinks = [
  { name: "Inici", href: "/" },
  { name: "Serveis", href: "/serveis" },
  { name: "Rutes", href: "/rutes" },
  { name: "Blog", href: "/blog" },
  { name: "Nosaltres", href: "/nosaltres" },
  { name: "Seguiment", href: "/tracking" },
  { name: "Contacte", href: "/contacte" },
];

export function Header() {
  const pathname = usePathname();

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
    if (href.startsWith("/#")) {
      e.preventDefault();
      const sectionId = href.substring(2);
      
      if (pathname === '/') {
        const section = document.getElementById(sectionId);
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        window.location.href = `/#${sectionId}`;
      }
    }
  };

  return (
    <header id="inicio" className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="container flex h-16 max-w-7xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Logo />
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={(e) => handleScroll(e, link.href)}
              className="transition-colors hover:text-primary font-bold"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
           <Button asChild className="hidden sm:flex font-black shadow-md">
             <Link href="/login" className="flex items-center gap-2">
               <UserCircle className="h-4 w-4" />
               Àrea Clients
             </Link>
           </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Menú</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <nav className="grid gap-6 text-lg font-medium mt-8">
                <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
                  <Logo />
                </Link>
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleScroll(e, link.href)}
                    className="transition-colors hover:text-primary font-bold"
                  >
                    {link.name}
                  </Link>
                ))}
                 <Separator className="my-2" />
                 <Link href="/login" className="transition-colors hover:text-primary flex items-center gap-2 font-black">
                    <UserCircle className="h-5 w-5" />
                    Àrea Clients
                 </Link>
                <Button asChild className="mt-4 font-black">
                  <Link href="/pressupost">Cotitzar enviament</Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
