import Image from "next/image";

import { partners } from "@/data/partners";

type PartnersCarouselProps = {
  title?: string;
};

export function PartnersCarousel({ title = "Marcas colaboradoras" }: PartnersCarouselProps) {
  const duplicated = [...partners, ...partners];

  return (
    <section className="surface-card overflow-hidden border-primary/20 bg-gradient-to-br from-white via-surface to-white px-4 py-6 sm:px-6 sm:py-7">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Partners tecnológicos</p>
      <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
      <p className="mt-1 text-sm text-muted">Tecnología y colaboración clínica aplicada al posgrado.</p>

      <div className="relative mt-5 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent" />
        <div className="partners-track">
          {duplicated.map((partner, index) => (
            <article
              key={`${partner.name}-${index}`}
              className="flex h-20 w-40 shrink-0 items-center justify-center rounded-2xl border border-border bg-surface px-4 grayscale transition duration-300 hover:grayscale-0"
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
