import { Cpu, FlaskConical, Layers3 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { AnimatedCard } from "@/components/animated-card";
import { AnimatedReveal } from "@/components/animated-reveal";
import { PartnersCarousel } from "@/components/partners-carousel";
import { SectionWrapper } from "@/components/section-wrapper";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { modules } from "@/data/modules";
import { speakers } from "@/data/speakers";
import { ctaByIndex } from "@/lib/whatsapp";

const pillars = [
  {
    title: "Metodología estructurada",
    description: "Secuencia progresiva por competencias clínicas para maximizar transferencia asistencial.",
    icon: Layers3
  },
  {
    title: "Casos clínicos reales",
    description: "Resolución guiada de escenarios reales para entrenar criterio y precisión terapéutica.",
    icon: FlaskConical
  },
  {
    title: "Integración tecnológica",
    description: "Aplicación clínica de herramientas avanzadas en entornos asistenciales actuales.",
    icon: Cpu
  }
];

export default function ProgramPage() {
  return (
    <div>
      <SectionWrapper tone="white" shape>
        <AnimatedReveal>
          <div className="surface-card border-primary/20 bg-gradient-to-br from-white via-surface to-white p-7 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Itinerario formativo</p>
            <h1 className="editorial-title mt-3 text-5xl font-bold sm:text-6xl">Programa del posgrado</h1>
            <p className="mt-5 max-w-3xl text-muted sm:text-lg">
              Un recorrido intensivo, presencial y clínicamente orientado para fisioterapeutas que buscan profundizar en columna y neuroeje con criterios de alta precisión.
            </p>
            <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-surface">
              <Image
                src="/editorial/course/apoyo-tecnologia-01.jpg"
                alt="Aplicación de tecnología clínica en una sesión práctica del programa"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 80vw, 100vw"
              />
            </div>
          </div>
        </AnimatedReveal>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, description }, index) => (
            <AnimatedCard key={title} delay={index * 0.05}>
              <article className="surface-card surface-card-hover h-full p-5">
                <div className="inline-flex rounded-xl border border-primary/25 bg-primary/10 p-2.5">
                  <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                </div>
                <h2 className="mt-3 text-lg font-semibold">{title}</h2>
                <p className="mt-2 text-sm text-muted">{description}</p>
              </article>
            </AnimatedCard>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper tone="mist" pattern>
        <div className="grid gap-4 lg:grid-cols-2">
          {modules.map((module, index) => {
            const speaker = speakers.find((item) => item.id === module.speakerId);

            return (
              <AnimatedCard key={module.slug} delay={index * 0.03}>
                <article className="surface-card surface-card-hover h-full p-5">
                  <p className="inline-flex rounded-full border border-border bg-surface px-2.5 py-1 text-xs font-semibold text-muted">
                    Módulo {index + 1} · {module.dates}
                  </p>
                  <h2 className="mt-3 text-xl font-semibold">{module.title}</h2>
                  <p className="mt-1 text-sm text-muted">Docente: {speaker?.name ?? "Por definir"}</p>
                  <p className="mt-3 text-sm text-muted">{module.summary}</p>
                  <Link href={`/programa/${module.slug}`} className="button-secondary mt-4">
                    Ver estructura del módulo
                  </Link>
                </article>
              </AnimatedCard>
            );
          })}
        </div>
      </SectionWrapper>

      <SectionWrapper tone="white">
        <PartnersCarousel title="Empresas colaboradoras del programa" />
      </SectionWrapper>

      <SectionWrapper tone="mint" pattern>
        <AnimatedReveal>
          <div className="rounded-3xl border border-primary/25 bg-white p-7 sm:p-10">
            <h2 className="editorial-title text-3xl font-bold tracking-tight sm:text-4xl">¿Quieres reservar plaza?</h2>
            <p className="mt-3 text-muted">Precio y horarios detallados: consultar por WhatsApp.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <WhatsAppLink label={ctaByIndex(0)} />
              <WhatsAppLink label={ctaByIndex(1)} className="button-secondary" />
            </div>
          </div>
        </AnimatedReveal>
      </SectionWrapper>
    </div>
  );
}
