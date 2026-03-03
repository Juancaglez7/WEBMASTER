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
    <header className="sticky top-0 z-40 border-b border-border/80 bg-white/85 backdrop-blur-xl">
      <div className="container-shell flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3" aria-label="Ir al inicio">
          <Image
            src="/branding/zoi-institute-v2.jpeg"
            alt="Logo Zoi Institute"
            width={64}
            height={64}
            className="h-12 w-12 rounded-2xl border border-border bg-white object-cover shadow-card sm:h-14 sm:w-14"
            priority
          />
          <span className="hidden text-xs font-semibold uppercase tracking-[0.14em] text-muted lg:inline">by Zoi Spine Program</span>
        </Link>
        <nav className="flex items-center gap-2 rounded-full border border-border/80 bg-white px-2 py-1 text-xs text-muted shadow-[0_12px_28px_-26px_rgba(16,33,39,0.7)] sm:gap-3 sm:text-sm" aria-label="Principal">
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
