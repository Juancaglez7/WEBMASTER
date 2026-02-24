import { ArrowRight, CalendarClock, CheckCircle2, Cpu, GraduationCap, MapPin, Microscope, ShieldCheck, Stethoscope } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { PartnersCarousel } from "@/components/partners-carousel";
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

const faqs = [
  {
    question: "¿Este posgrado es universitario?",
    answer: "No. Es una formación de especialización profesional para fisioterapeutas, con enfoque práctico presencial."
  },
  {
    question: "¿Dónde se imparte?",
    answer: "En formato presencial en Madrid, con seminarios intensivos por módulos."
  },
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
    question: "¿Cómo es la metodología formativa?",
    answer: "Se combina práctica guiada, análisis de casos y criterios de decisión clínica. Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  },
  {
    question: "¿Qué nivel de aplicabilidad tiene en consulta?",
    answer: "El contenido está orientado a transferencia inmediata al entorno asistencial. Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  },
  {
    question: "¿Habrá material de apoyo y dossier?",
    answer: "Sí, está prevista la entrega de material complementario por módulo. Lorem ipsum dolor sit amet, consectetur adipiscing elit."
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

export default function HomePage() {
  return (
    <div>
      <section className="container-shell py-12 sm:py-16">
        <div className="surface-card grid overflow-hidden border-primary/20 bg-white lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative p-7 sm:p-10">
            <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-primary/10 blur-2xl" aria-hidden="true" />
            <span className="relative mb-6 inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-muted">
              <MapPin className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Presencial · Madrid
            </span>
            <h1 className="relative max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Posgrado en Fisioterapia Integrativa
              <br />
              y Abordaje Clínico del Neuroeje
            </h1>
            <p className="mt-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">by Zoi Spine Program</p>
            <p className="mt-6 max-w-2xl text-base text-muted sm:text-lg">
              Formación presencial para fisioterapeutas con enfoque clínico avanzado, tecnología aplicada y metodología orientada a resultados.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppLink label={ctaByIndex(0)} />
              <Link href="#calendario" className="button-secondary">
                Ver calendario
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-8 grid max-w-lg grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl border border-border bg-surface px-4 py-3">
                <p className="font-semibold text-text">7 módulos</p>
                <p className="text-muted">de Nov 2026 a May 2027</p>
              </div>
              <div className="rounded-2xl border border-border bg-surface px-4 py-3">
                <p className="font-semibold text-text">Formato intensivo</p>
                <p className="text-muted">clínico y aplicado</p>
              </div>
            </div>
          </div>

          <div className="relative min-h-[320px] border-t border-border lg:min-h-full lg:border-l lg:border-t-0">
            <Image
              src="/hero-columna.jpg"
              alt="Fisioterapeuta realizando valoración clínica de columna"
              fill
              className="object-cover"
              priority
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-text/45 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      <section className="container-shell pb-12 sm:pb-16">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Una formación clínica con enfoque real de consulta</h2>
            <p className="mt-4 text-muted">
              Este posgrado no universitario está diseñado para fisioterapeutas que buscan elevar su capacidad de valoración e intervención en columna y neuroeje.
            </p>
            <p className="mt-3 text-muted">
              La propuesta combina razonamiento clínico, tecnología de última generación y práctica guiada para consolidar un criterio terapéutico robusto.
            </p>
          </div>
          <div className="surface-card border-primary/20 bg-gradient-to-br from-primary/10 to-white p-6">
            <h3 className="text-xl font-semibold">Descargar dossier</h3>
            <p className="mt-2 text-sm text-muted">Acceso provisional. Se habilitará la versión final en la siguiente actualización.</p>
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="mt-5 inline-flex cursor-not-allowed items-center rounded-full border border-border bg-white px-4 py-2.5 text-sm font-semibold text-muted"
            >
              Descargar dossier (próximamente)
            </button>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="container-shell">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Beneficios clave</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map(({ icon: Icon, title, description }) => (
              <article key={title} className="surface-card surface-card-hover p-5">
                <div className="inline-flex rounded-xl border border-primary/20 bg-primary/10 p-2">
                  <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell py-12 sm:py-16">
        <PartnersCarousel title="Tecnología y colaboradores del programa" />
      </section>

      <section id="calendario" className="container-shell pb-12 sm:pb-16">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Calendario de módulos</h2>
            <p className="mt-3 text-muted">Secuencia intensiva diseñada para progresar de la valoración al abordaje clínico avanzado.</p>
          </div>
          <Link href="/programa" className="button-secondary">
            Ver programa completo
          </Link>
        </div>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {modules.map((module) => {
            const speaker = speakers.find((item) => item.id === module.speakerId);
            return (
              <article key={module.slug} className="surface-card surface-card-hover p-5">
                <p className="inline-flex items-center rounded-full bg-surface px-2.5 py-1 text-xs font-semibold text-muted">
                  <CalendarClock className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  {module.dates}
                </p>
                <h3 className="mt-3 text-xl font-semibold">{module.title}</h3>
                <p className="mt-1 text-sm text-muted">Docente: {speaker?.name ?? "Por definir"}</p>
                <p className="mt-3 text-sm text-muted">{module.summary}</p>
                <Link href={`/programa/${module.slug}`} className="mt-4 inline-flex items-center text-sm font-semibold text-primary hover:underline">
                  Ver detalle del módulo
                  <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="container-shell">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Equipo docente</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {speakers.map((speaker) => (
              <article key={speaker.id} className="surface-card surface-card-hover p-5">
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
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell py-12 sm:py-16">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Preguntas frecuentes</h2>
        <div className="mt-8 space-y-3">
          {faqs.map((faq) => (
            <details key={faq.question} className="surface-card group p-5 open:border-primary/30 open:bg-surface/40">
              <summary className="cursor-pointer list-none pr-8 text-base font-semibold marker:hidden">{faq.question}</summary>
              <p className="mt-3 text-sm text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="container-shell pb-12 sm:pb-16">
        <div className="rounded-3xl border border-primary/25 bg-gradient-to-r from-primary/15 via-white to-surface p-7 sm:p-10">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Da el siguiente paso en tu especialización clínica</h2>
          <p className="mt-3 max-w-2xl text-muted">
            Solicita información o reserva tu plaza por WhatsApp. Detalles de precio y horarios disponibles por contacto directo.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <WhatsAppLink label={ctaByIndex(1)} />
            <WhatsAppLink label={ctaByIndex(0)} className="button-secondary" />
          </div>
        </div>
      </section>
    </div>
  );
}
