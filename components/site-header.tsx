import Image from "next/image";
import Link from "next/link";

import { ctaByIndex } from "@/lib/whatsapp";

import { WhatsAppLink } from "./whatsapp-link";

const links = [
  { href: "/programa", label: "Programa" },
  { href: "/ponentes", label: "Docentes" },
  { href: "/contacto", label: "Contacto" }
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/90 backdrop-blur">
      <div className="container-shell flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center" aria-label="Ir al inicio">
          <Image
            src="/logo-master.svg"
            alt="Logo del posgrado"
            width={56}
            height={56}
            className="h-11 w-11 rounded-lg border border-border bg-surface p-1 sm:h-12 sm:w-12"
            priority
          />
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
