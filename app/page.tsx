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
    description: "Aprende a decidir con criterio en patología vertebral compleja desde la primera sesión.",
    icon: Stethoscope
  },
  {
    title: "Tecnología de última generación",
    description: "Integración real de ecografía, neuromodulación y herramientas premium-tech.",
    icon: Cpu
  },
  {
    title: "Aplicación inmediata",
    description: "Cada módulo está orientado a práctica clínica directa y resultados medibles.",
    icon: CheckCircle2
  },
  {
    title: "Enfoque seguro y estructurado",
    description: "Protocolos claros para abordar pacientes con dolor cervical, torácico y lumbosacro.",
    icon: ShieldCheck
  },
  {
    title: "Casos clínicos guiados",
    description: "Metodología basada en casos reales para mejorar precisión diagnóstica y terapéutica.",
    icon: Microscope
  },
  {
    title: "Mentorización docente",
    description: "Aprende de referentes con experiencia clínica y docente en columna vertebral.",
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
    answer: "En formato presencial en Madrid, con sesiones intensivas por módulo."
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
    question: "¿Puedo reservar plaza ya?",
    answer: "Sí. Puedes escribir por WhatsApp para solicitar información y reservar plaza. Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  },
  {
    question: "¿Hay requisitos previos?",
    answer: "Está orientado a fisioterapeutas que buscan especialización clínica en columna vertebral y neuroeje. Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  },
  {
    question: "¿Incluye material adicional?",
    answer: "Sí, habrá material de apoyo y dossier académico. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor."
  },
  {
    question: "¿Cómo recibo detalles finales de inscripción?",
    answer: "Todo el proceso se gestiona por WhatsApp para una atención rápida y personalizada. Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  },
  {
    question: "¿Qué metodología se utiliza durante el programa?",
    answer: "Metodología práctica con casos clínicos, razonamiento terapéutico y aplicación de tecnología clínica avanzada. Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  },
  {
    question: "¿Se trabaja con casos reales de consulta?",
    answer: "Sí, el enfoque está orientado a la práctica clínica y a la toma de decisiones en escenarios reales. Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  },
  {
    question: "¿Cómo se organiza el seguimiento entre módulos?",
    answer: "Se plantean contenidos progresivos para facilitar continuidad y transferencia clínica entre seminarios. Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  },
  {
    question: "¿Hay plazas limitadas?",
    answer: "Sí, las plazas son limitadas para garantizar una experiencia formativa de alta calidad. Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  }
];

export default function HomePage() {
  return (
    <div>
      <section className="container-shell py-14 sm:py-20">
        <div className="surface-card overflow-hidden border-primary/20 bg-white shadow-premium">
          <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="p-7 sm:p-10">
              <span className="mb-6 inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-muted">
                <MapPin className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                Presencial · Madrid
              </span>
              <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Posgrado en Fisioterapia Integrativa
                <br />
                y Abordaje Clínico del Neuroeje
              </h1>
              <p className="mt-3 text-base font-semibold text-primary sm:text-lg">by Zoi Spine Program</p>
              <p className="mt-6 max-w-2xl text-base text-muted sm:text-lg">
                Formación intensiva para fisioterapeutas con metodología clínica, tecnología de vanguardia y aplicabilidad desde el primer módulo.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <WhatsAppLink label={ctaByIndex(0)} />
                <Link href="#calendario" className="button-secondary">
                  Ver calendario
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="relative min-h-[280px] border-t border-border lg:min-h-full lg:border-l lg:border-t-0">
              <Image
                src="/hero-columna.jpg"
                alt="Fisioterapeuta realizando tratamiento de columna en consulta clínica."
                fill
                className="object-cover"
                priority
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Qué es este posgrado</h2>
            <p className="mt-4 text-muted">
              Un itinerario presencial no universitario orientado a fisioterapeutas que quieren profundizar en evaluación, intervención manual, ejercicio activo y técnicas avanzadas en columna.
            </p>
            <p className="mt-3 text-muted">
              Diseñado con estética y enfoque premium-tech, combina evidencia clínica, práctica guiada y aplicabilidad real para elevar tu nivel asistencial.
            </p>
          </div>
          <div className="surface-card border-border/80 bg-surface p-6">
            <h3 className="text-xl font-semibold">Descargar dossier</h3>
            <p className="mt-2 text-sm text-muted">
              Pronto disponible con temario completo y detalles académicos.
            </p>
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="mt-5 inline-flex cursor-not-allowed items-center rounded-xl border border-border bg-white px-4 py-2.5 text-sm font-semibold text-muted"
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
                <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell pb-12 sm:pb-16">
        <PartnersCarousel />
      </section>

      <section id="calendario" className="container-shell py-12 sm:py-16">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Calendario de módulos</h2>
            <p className="mt-3 text-muted">Bloques intensivos presenciales centrados en columna vertebral.</p>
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
                <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-surface">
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
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">FAQs</h2>
        <div className="mt-8 space-y-3">
          {faqs.map((faq) => (
            <details key={faq.question} className="surface-card group p-5">
              <summary className="cursor-pointer list-none pr-8 text-base font-semibold marker:hidden">{faq.question}</summary>
              <p className="mt-2 text-sm text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="container-shell pb-12 sm:pb-16">
        <div className="rounded-3xl border border-primary/25 bg-gradient-to-r from-primary/10 to-white p-7 sm:p-10">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">¿Listo para especializarte en columna?</h2>
          <p className="mt-3 max-w-2xl text-muted">
            Solicita información o reserva tu plaza directamente por WhatsApp. Precio y horarios detallados disponibles por contacto directo.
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
