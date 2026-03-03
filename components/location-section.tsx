import { ExternalLink, MapPin } from "lucide-react";

import { AnimatedReveal } from "@/components/animated-reveal";
import { SectionWrapper } from "@/components/section-wrapper";

const googleMapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Helios%20Electromedicina%2C%20C.%20de%20Alfonso%20G%C3%B3mez%2C%2038%2C%20San%20Blas-Canillejas%2C%2028037%20Madrid";

export function LocationSection() {
  return (
    <SectionWrapper tone="white">
      <div className="surface-card overflow-hidden border-primary/20 bg-gradient-to-br from-white via-surface to-white p-5 shadow-card sm:p-7 lg:p-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_1.15fr] lg:items-center">
          <AnimatedReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary/80">Sede del programa</p>
            <h2 className="editorial-title mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Formación presencial en Madrid</h2>
            <div className="mt-4">
              <p className="text-base font-semibold text-text">Helios Electromedicina</p>
              <p className="mt-1 text-sm text-muted">Centro colaborador del programa</p>
            </div>
            <div className="mt-4 flex items-start gap-3 rounded-2xl border border-border bg-white/80 px-4 py-4">
              <div className="inline-flex rounded-xl border border-primary/20 bg-primary/10 p-2 text-primary">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-text">Dónde se imparte</p>
                <p className="mt-1 text-sm leading-6 text-muted">C. de Alfonso Gómez, 38, San Blas-Canillejas, 28037 Madrid</p>
              </div>
            </div>
            <p className="mt-4 max-w-xl text-sm text-muted">
              La sede combina entorno clínico, tecnología aplicada y accesibilidad para una experiencia formativa presencial alineada con el enfoque del programa.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="button-primary"
                aria-label="Abrir la ubicación de Helios Electromedicina en Google Maps"
              >
                Cómo llegar en Google Maps
                <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.08}>
            <div className="overflow-hidden rounded-[28px] border border-border bg-surface shadow-[0_18px_40px_-30px_rgba(16,33,39,0.45)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3036.8204714644767!2d-3.629185924460338!3d40.43497405452952!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd422f142c6bca6f%3A0x2568eee9f75c3b7c!2sHelios%20Electromedicina%20S.L.!5e0!3m2!1ses!2ses!4v1772572381681!5m2!1ses!2ses"
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mapa de Helios Electromedicina en Madrid"
                />
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </div>
    </SectionWrapper>
  );
}
