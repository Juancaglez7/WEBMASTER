import { ArrowRight, CheckCircle2, Cpu, GraduationCap, MapPin, Microscope, ShieldCheck, Stethoscope } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { AnimatedCard } from "@/components/animated-card";
import { AnimatedReveal } from "@/components/animated-reveal";
import { FaqCards } from "@/components/faq-cards";
import { LocationSection } from "@/components/location-section";
import { PartnersCarousel } from "@/components/partners-carousel";
import { SectionWrapper } from "@/components/section-wrapper";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { modules } from "@/data/modules";
import { speakers } from "@/data/speakers";
import { ctaByIndex } from "@/lib/whatsapp";

const benefits = [
  {
    title: "Razonamiento clínico avanzado",
    description: "Aprende a tomar decisiones complejas con criterio clínico y seguridad terapéutica.",
    icon: Stethoscope
  },
  {
    title: "Tecnología de última generación",
    description: "Integra ecografía, neuromodulación y herramientas premium-tech en tu práctica.",
    icon: Cpu
  },
  {
    title: "Aplicación inmediata",
    description: "Cada módulo está diseñado para trasladarse a consulta desde el primer día.",
    icon: CheckCircle2
  },
  {
    title: "Protocolos estructurados",
    description: "Abordajes claros para zona cervical, torácica y lumbosacra.",
    icon: ShieldCheck
  },
  {
    title: "Casos clínicos reales",
    description: "Trabajo clínico basado en escenarios reales y razonamiento aplicado.",
    icon: Microscope
  },
  {
    title: "Docencia de alto nivel",
    description: "Equipo docente con experiencia asistencial y académica consolidada.",
    icon: GraduationCap
  }
];

const programFaqs = [
  {
    question: "¿A quién va dirigido este posgrado?",
    answer: "Está dirigido a fisioterapeutas que buscan una formación de especialización profesional con enfoque práctico presencial."
  },
  {
    question: "¿Dónde se imparte?",
    answer: "En formato presencial en Madrid, con seminarios intensivos por módulos."
  },
  {
    question: "¿Cómo es la metodología formativa?",
    answer: "Se combina práctica guiada, análisis de casos y criterios de decisión clínica. Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  },
  {
    question: "¿Qué nivel de aplicabilidad tiene en consulta?",
    answer: "El contenido está orientado a transferencia inmediata al entorno asistencial. Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  }
];

const enrollmentFaqs = [
  {
    question: "¿Cuál es el precio?",
    answer: "Consultar por WhatsApp."
  },
  {
    question: "¿Qué horario tiene cada módulo?",
    answer: "Consultar por WhatsApp."
  },
  {
    question: "¿Se puede reservar plaza antes de cerrar el programa completo?",
    answer: "Sí. Puedes contactar por WhatsApp para resolver dudas y reservar plaza. Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  },
  {
    question: "¿Las plazas son limitadas?",
    answer: "Sí. El formato busca mantener grupos de trabajo controlados para garantizar calidad docente. Lorem ipsum dolor sit amet."
  },
  {
    question: "¿Cómo se gestiona la inscripción final?",
    answer: "Todo el proceso se gestiona por WhatsApp para una atención directa y personalizada."
  }
];

const monthShort: Record<string, string> = {
  Noviembre: "NOV",
  Diciembre: "DIC",
  Enero: "ENE",
  Febrero: "FEB",
  Marzo: "MAR",
  Abril: "ABR",
  Mayo: "MAY"
};

const formatModuleDateLabel = (dates: string) => {
  const normalized = dates.replace(/-/g, "–");
  const [range, month, year] = normalized.split(" ");
  const shortMonth = monthShort[month] ?? month?.toUpperCase();
  return `${range} ${shortMonth} ${year}`.trim();
};

export default function HomePage() {
  const director = speakers.find((speaker) => speaker.role.toLowerCase().includes("director del programa"));
  const otherSpeakers = speakers.filter((speaker) => speaker.id !== director?.id);

  return (
    <div>
      <section className="hero-shell border-b border-border/60">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/hero-home.jpg')" }}
          aria-hidden="true"
        />
        <div className="hero-overlay absolute inset-0" aria-hidden="true" />
        <div className="container-shell relative flex min-h-[inherit] items-center py-14 sm:py-20">
          <AnimatedReveal className="max-w-3xl">
            <span className="hero-badge">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Presencial en Madrid
            </span>
            <h1 className="editorial-title mt-6 text-6xl font-bold text-white sm:text-7xl lg:text-8xl">
              Posgrado en Fisioterapia Integrativa
              <br />
              y Abordaje Clínico del Neuroeje
            </h1>
            <p className="mt-3 text-sm font-semibold uppercase tracking-[0.16em] text-white/85">Zoi Institute</p>
            <p className="mt-6 max-w-xl text-base text-white/90 sm:text-lg">
              Formación presencial para fisioterapeutas con enfoque clínico avanzado, tecnología aplicada y metodología orientada a resultados.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppLink label={ctaByIndex(0)} className="button-primary group" />
              <Link
                href="#calendario"
                className="button-secondary group border-white/30 bg-white/5 text-white backdrop-blur-md hover:border-white/80 hover:bg-white/15 hover:text-white"
              >
                Ver calendario
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-9 grid max-w-lg grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl border border-white/30 bg-white/15 px-4 py-3 text-white backdrop-blur-sm">
                <p className="font-semibold">7 módulos</p>
                <p className="text-white/85">de Nov 2026 a May 2027</p>
              </div>
              <div className="rounded-2xl border border-white/30 bg-white/15 px-4 py-3 text-white backdrop-blur-sm">
                <p className="font-semibold">Formato intensivo</p>
                <p className="text-white/85">clínico y aplicado</p>
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </section>

      <SectionWrapper tone="white" pattern shape>
        <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <AnimatedReveal>
            <h2 className="editorial-title text-4xl font-bold tracking-tight sm:text-5xl">Una formación clínica con enfoque real de consulta</h2>
            <p className="mt-4 text-muted">
              Este posgrado está diseñado para fisioterapeutas que buscan elevar su capacidad de valoración e intervención en columna y neuroeje.
            </p>
            <p className="mt-3 text-muted">
              La propuesta combina razonamiento clínico, tecnología de última generación y práctica guiada para consolidar un criterio terapéutico robusto.
            </p>
            <p className="mt-4 text-sm font-medium text-muted">Formación práctica, clínica y aplicada en entorno profesional real.</p>
          </AnimatedReveal>
          <AnimatedReveal delay={0.08}>
            <article className="surface-card overflow-hidden border-primary/20 bg-white p-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface">
                <Image
                  src="/editorial/course/bloque-practica-01.jpg"
                  alt="Práctica clínica aplicada durante una sesión formativa del posgrado"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 45vw, 100vw"
                />
              </div>
            </article>
          </AnimatedReveal>
        </div>
      </SectionWrapper>

      <SectionWrapper tone="mist" pattern>
        <AnimatedReveal>
          <h2 className="editorial-title text-4xl font-bold tracking-tight sm:text-5xl">Beneficios clave</h2>
        </AnimatedReveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ icon: Icon, title, description }, index) => {
            const large = index === 0;
            const variantClass = index % 2 === 0 ? "bg-white" : "bg-gradient-to-br from-white to-surface";
            return (
              <AnimatedCard key={title} delay={index * 0.04} className={large ? "sm:col-span-2 lg:col-span-2" : ""}>
                <article className={`surface-card surface-card-hover h-full p-5 ${variantClass}`}>
                  <div className="inline-flex rounded-xl border border-primary/30 bg-primary/10 p-2.5">
                    <Icon className={`${large ? "h-6 w-6" : "h-5 w-5"} text-primary`} aria-hidden="true" />
                  </div>
                  <h3 className={`${large ? "text-2xl sm:text-[1.65rem]" : "text-lg"} mt-4 font-semibold`}>{title}</h3>
                  <p className="mt-2 text-sm text-muted">{description}</p>
                </article>
              </AnimatedCard>
            );
          })}
        </div>
      </SectionWrapper>

      <SectionWrapper tone="white">
        <PartnersCarousel title="Tecnología y colaboradores del programa" />
      </SectionWrapper>

      <SectionWrapper id="calendario" tone="mint" pattern className="py-10 sm:py-12">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
          <AnimatedReveal>
            <h2 className="editorial-title text-4xl font-bold tracking-tight sm:text-5xl">Calendario de módulos</h2>
            <p className="mt-3 text-muted">Secuencia intensiva diseñada para progresar de la valoración al abordaje clínico avanzado.</p>
          </AnimatedReveal>
          <Link href="/programa" className="button-secondary">
            Ver programa completo
          </Link>
        </div>
        <div className="mt-8 rounded-[30px] border border-border bg-white p-4 shadow-card sm:p-6">
          <div className="grid gap-x-4 gap-y-6 lg:grid-cols-2">
            {modules.map((module, index) => {
              const speaker = speakers.find((item) => item.id === module.speakerId);
              const isFirstRow = index < 2;
              return (
                <AnimatedCard key={module.slug} delay={index * 0.03}>
                  <article className={`surface-card surface-card-hover h-full ${isFirstRow ? "p-7 sm:min-h-[260px] sm:p-8" : "p-6 sm:p-7"}`}>
                    <p className="text-xs font-semibold uppercase tracking-[0.11em] text-muted">
                      Módulo {index + 1} · {formatModuleDateLabel(module.dates)}
                    </p>
                    <h3 className="mt-4 text-xl font-semibold">{module.title}</h3>
                    <p className="mt-1 text-sm text-muted">Docente: {speaker?.name ?? "Por definir"}</p>
                    <p className="mt-3 text-sm text-muted">{module.summary}</p>
                    <Link href={`/programa/${module.slug}`} className="button-secondary mt-4">
                      Ver detalle del módulo
                    </Link>
                  </article>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper tone="white" className="py-8 sm:py-10">
        <AnimatedReveal>
          <div className="surface-card overflow-hidden border-primary/20 bg-white p-2">
            <div className="relative aspect-[16/7] overflow-hidden rounded-2xl border border-border bg-surface">
              <Image
                src="/editorial/course/franja-clinica-01.jpg"
                alt="Entorno formativo presencial con casos clínicos reales"
                fill
                className="object-cover"
                sizes="100vw"
              />
            </div>
          </div>
        </AnimatedReveal>
      </SectionWrapper>

      <LocationSection />

      <SectionWrapper tone="white">
        <AnimatedReveal>
          <h2 className="editorial-title text-4xl font-bold tracking-tight sm:text-5xl">Equipo docente</h2>
        </AnimatedReveal>
        {director ? (
          <AnimatedReveal className="mt-7">
            <article className="surface-card surface-card-hover overflow-hidden border-primary/25 bg-gradient-to-br from-white via-surface to-white p-5 sm:p-7">
              <p className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                Dirección del programa
              </p>
              <div className="mt-4 grid gap-5 md:grid-cols-[220px_1fr] md:items-center">
                <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-surface">
                  <Image
                    src={director.image}
                    alt={director.name}
                    fill
                    className="object-cover"
                    style={{ objectPosition: director.imagePosition ?? "50% 18%" }}
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold">{director.name}</h3>
                  <p className="mt-1 text-sm font-medium text-primary">{director.role}</p>
                  <p className="mt-3 text-sm text-muted">{director.bio}</p>
                </div>
              </div>
            </article>
          </AnimatedReveal>
        ) : null}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {otherSpeakers.map((speaker, index) => (
            <AnimatedCard key={speaker.id} delay={index * 0.04}>
              <article
                className={`surface-card surface-card-hover h-full p-5 ${
                  index === 0 ? "sm:col-span-2 lg:col-span-2 bg-gradient-to-br from-white via-white to-surface" : "bg-white"
                }`}
              >
                <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-surface">
                  <Image
                    src={speaker.image}
                    alt={speaker.name}
                    fill
                    className="object-cover"
                    style={{ objectPosition: speaker.imagePosition ?? "50% 18%" }}
                  />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{speaker.name}</h3>
                <p className="mt-1 text-sm font-medium text-primary">{speaker.role}</p>
                <p className="mt-2 text-sm text-muted">{speaker.bio}</p>
              </article>
            </AnimatedCard>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper tone="mist" pattern className="py-12 sm:py-14">
        <AnimatedReveal>
          <h2 className="editorial-title text-4xl font-bold tracking-tight sm:text-5xl">Preguntas frecuentes</h2>
        </AnimatedReveal>
        <div className="mt-6">
          <FaqCards programFaqs={programFaqs} enrollmentFaqs={enrollmentFaqs} />
        </div>
      </SectionWrapper>

      <SectionWrapper tone="white">
        <AnimatedReveal>
          <div className="rounded-3xl border border-primary/25 bg-gradient-to-r from-primary/15 via-white to-surface p-7 sm:p-10">
            <h2 className="editorial-title text-4xl font-bold tracking-tight sm:text-5xl">Da el siguiente paso en tu especialización clínica</h2>
            <p className="mt-3 max-w-2xl text-muted">
              Solicita información o reserva tu plaza por WhatsApp. Detalles de precio y horarios disponibles por contacto directo.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <WhatsAppLink label={ctaByIndex(1)} />
              <WhatsAppLink label={ctaByIndex(0)} className="button-secondary" />
            </div>
          </div>
        </AnimatedReveal>
      </SectionWrapper>
    </div>
  );
}
