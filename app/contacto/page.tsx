import { Mail, Phone } from "lucide-react";

import { AnimatedCard } from "@/components/animated-card";
import { AnimatedReveal } from "@/components/animated-reveal";
import { SectionWrapper } from "@/components/section-wrapper";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { ctaByIndex } from "@/lib/whatsapp";

export default function ContactPage() {
  return (
    <div>
      <SectionWrapper tone="mint" pattern shape>
        <AnimatedReveal>
          <section className="surface-card mx-auto max-w-4xl border-primary/20 bg-gradient-to-br from-white via-surface to-[#eaf8f5] p-8 text-center shadow-premium sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Canal de inscripción</p>
            <h1 className="editorial-title mt-3 text-5xl font-bold sm:text-6xl">Contacto y preinscripción</h1>
            <p className="mx-auto mt-4 max-w-2xl text-muted">
              La vía principal de contacto es WhatsApp para resolver dudas y gestionar tu reserva de plaza.
            </p>
            <div className="mt-8 flex justify-center">
              <WhatsAppLink
                label={ctaByIndex(1)}
                className="button-primary w-full max-w-md px-8 py-3.5 text-base shadow-[0_20px_40px_-26px_rgba(18,166,150,0.8)]"
              />
            </div>
          </section>
        </AnimatedReveal>

        <section className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-2">
          <AnimatedCard>
            <article className="surface-card surface-card-hover h-full bg-white p-5">
              <div className="inline-flex rounded-xl border border-primary/20 bg-primary/10 p-2.5">
                <Mail className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <h2 className="mt-3 font-semibold">Email</h2>
              <p className="mt-1 text-sm text-muted">Placeholder opcional</p>
            </article>
          </AnimatedCard>
          <AnimatedCard delay={0.06}>
            <article className="surface-card surface-card-hover h-full bg-white p-5">
              <div className="inline-flex rounded-xl border border-primary/20 bg-primary/10 p-2.5">
                <Phone className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <h2 className="mt-3 font-semibold">Teléfono</h2>
              <p className="mt-1 text-sm text-muted">Placeholder opcional</p>
            </article>
          </AnimatedCard>
        </section>
      </SectionWrapper>
    </div>
  );
}

