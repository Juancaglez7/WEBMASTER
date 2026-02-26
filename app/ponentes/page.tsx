import Image from "next/image";

import { AnimatedCard } from "@/components/animated-card";
import { AnimatedReveal } from "@/components/animated-reveal";
import { SectionWrapper } from "@/components/section-wrapper";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { modules } from "@/data/modules";
import { speakers } from "@/data/speakers";
import { ctaByIndex } from "@/lib/whatsapp";

export default function SpeakersPage() {
  return (
    <div>
      <SectionWrapper tone="white" shape>
        <AnimatedReveal>
          <h1 className="editorial-title text-5xl font-bold sm:text-6xl">Docentes</h1>
          <p className="mt-4 max-w-3xl text-muted">
            Equipo docente con experiencia asistencial y enfoque en aplicación clínica directa para fisioterapia de columna.
          </p>
        </AnimatedReveal>

        <section className="mt-10 grid gap-4 lg:grid-cols-2">
          {speakers.map((speaker, index) => {
            const speakerModules = modules.filter((module) => module.speakerId === speaker.id);

            return (
              <AnimatedCard key={speaker.id} delay={index * 0.04}>
                <article className="surface-card surface-card-hover h-full p-6">
                  <div className="relative mb-5 aspect-square overflow-hidden rounded-2xl border border-border bg-surface">
                    <Image
                      src={speaker.image}
                      alt={speaker.name}
                      fill
                      className="object-cover"
                      style={{ objectPosition: speaker.imagePosition ?? "50% 18%" }}
                    />
                  </div>
                  <h2 className="text-2xl font-semibold tracking-tight">{speaker.name}</h2>
                  <p className="mt-1 text-sm font-medium text-primary">{speaker.role}</p>
                  <p className="mt-3 text-sm text-muted">{speaker.bio}</p>

                  <h3 className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-muted">Módulos que imparte</h3>
                  <ul className="mt-3 space-y-2">
                    {speakerModules.map((module) => (
                      <li key={module.slug} className="rounded-xl border border-border bg-surface px-3 py-2 text-sm">
                        {module.title} · {module.dates}
                      </li>
                    ))}
                  </ul>
                </article>
              </AnimatedCard>
            );
          })}
        </section>
      </SectionWrapper>

      <SectionWrapper tone="mint" pattern>
        <AnimatedReveal>
          <section className="rounded-3xl border border-primary/25 bg-white p-7 sm:p-10">
            <h2 className="editorial-title text-3xl font-bold tracking-tight sm:text-4xl">Contacta por WhatsApp</h2>
            <p className="mt-3 text-muted">Para detalles de inscripción, precio y horarios: consultar por WhatsApp.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <WhatsAppLink label={ctaByIndex(0)} />
              <WhatsAppLink label={ctaByIndex(1)} className="button-secondary" />
            </div>
          </section>
        </AnimatedReveal>
      </SectionWrapper>
    </div>
  );
}

