import Image from "next/image";
import type { CSSProperties } from "react";

import { partners } from "@/data/partners";

type PartnersCarouselProps = {
  title?: string;
};

export function PartnersCarousel({ title = "Marcas colaboradoras" }: PartnersCarouselProps) {
  const primaryPartnerNames = ["epi", "helios medical", "storz medical"];
  const primaryPartners = partners.filter((partner) => primaryPartnerNames.includes(partner.name.toLowerCase()));
  const otherPartners = partners.filter((partner) => !primaryPartnerNames.includes(partner.name.toLowerCase()));
  const duplicated = [...otherPartners, ...otherPartners];
  const fadeStyle = {
    "--partners-bg": "247,250,249"
  } as CSSProperties;

  return (
    <section className="surface-card overflow-hidden border-primary/20 bg-gradient-to-br from-white via-surface to-white px-4 py-6 sm:px-6 sm:py-7">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Partners tecnológicos</p>
      <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
      <p className="mt-1 text-sm font-normal text-muted/85">Tecnología y colaboración clínica aplicada al posgrado.</p>

      <div className="mt-6 rounded-2xl border border-border/80 bg-[#f7faf9] p-5 sm:p-7">
        <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted/75">Partners tecnológicos principales</p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-5 sm:gap-7">
          {primaryPartners.map((partner) => (
            <article
              key={partner.name}
              className="flex h-24 w-48 shrink-0 items-center justify-center rounded-2xl border border-border bg-white px-6 shadow-[0_12px_26px_-24px_rgba(16,33,39,0.38)] sm:h-28 sm:w-56"
              aria-label={partner.name}
            >
              <Image
                src={partner.logo}
                alt={`Logo ${partner.name}`}
                width={156}
                height={56}
                className="max-h-12 w-auto object-contain sm:max-h-14"
              />
            </article>
          ))}
        </div>
      </div>

      <p className="mb-1 mt-8 text-[10px] font-medium uppercase tracking-[0.11em] text-muted/70">Otras marcas colaboradoras</p>
      <div className="relative mt-5 overflow-hidden py-3 sm:py-4" style={fadeStyle}>
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[100px] sm:w-[120px]"
          style={{
            background:
              "linear-gradient(to right, rgba(var(--partners-bg),0.98) 0%, rgba(var(--partners-bg),0.98) 8%, rgba(var(--partners-bg),0.84) 42%, rgba(var(--partners-bg),0) 100%)"
          }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[100px] sm:w-[120px]"
          style={{
            background:
              "linear-gradient(to left, rgba(var(--partners-bg),0.98) 0%, rgba(var(--partners-bg),0.98) 8%, rgba(var(--partners-bg),0.84) 42%, rgba(var(--partners-bg),0) 100%)"
          }}
        />
        <div className="partners-track">
          {duplicated.map((partner, index) => (
            <article
              key={`${partner.name}-${index}`}
              className="relative z-[1] flex h-20 w-40 shrink-0 items-center justify-center rounded-2xl border border-border bg-surface px-4 shadow-[0_10px_22px_-22px_rgba(16,33,39,0.45)] transition duration-300 hover:z-10 hover:-translate-y-0.5"
              aria-label={partner.name}
            >
              <Image
                src={partner.logo}
                alt={`Logo ${partner.name}`}
                width={128}
                height={48}
                className="max-h-10 w-auto object-contain"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
