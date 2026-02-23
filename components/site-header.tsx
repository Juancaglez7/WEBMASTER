import Image from "next/image";
import Link from "next/link";

import { ctaByIndex } from "@/lib/whatsapp";

import { WhatsAppLink } from "./whatsapp-link";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/programa", label: "Programa" },
  { href: "/ponentes", label: "Docentes" },
  { href: "/contacto", label: "Contacto" }
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/90 backdrop-blur">
      <div className="container-shell flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2" aria-label="Ir al inicio">
          <Image
            src="/logo-master.svg"
            alt="Logo del posgrado"
            width={34}
            height={34}
            className="h-8 w-8 rounded-md border border-border bg-surface p-0.5"
            priority
          />
          <span className="hidden font-semibold tracking-tight sm:inline">by zoi spine program</span>
        </Link>
        <nav className="flex items-center gap-3 text-xs text-muted sm:gap-5 sm:text-sm" aria-label="Principal">
          {links.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block">
          <WhatsAppLink label={ctaByIndex(0)} />
        </div>
      </div>
    </header>
  );
}
