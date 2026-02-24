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
    <header className="sticky top-0 z-40 border-b border-border/80 bg-white/80 backdrop-blur-xl">
      <div className="container-shell flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3" aria-label="Ir al inicio">
          <Image
            src="/logo-master.svg"
            alt="Logo del posgrado"
            width={56}
            height={56}
            className="h-11 w-11 rounded-xl border border-border bg-surface p-1 shadow-card sm:h-12 sm:w-12"
            priority
          />
          <span className="hidden text-sm font-semibold tracking-wide text-text/90 md:inline">by Zoi Spine Program</span>
        </Link>
        <nav className="flex items-center gap-2 rounded-full border border-border/80 bg-white/70 px-2 py-1 text-xs text-muted sm:gap-3 sm:text-sm" aria-label="Principal">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 transition hover:bg-surface hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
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
