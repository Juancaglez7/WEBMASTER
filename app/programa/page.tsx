import { ArrowRight, Cpu, FlaskConical, Layers3 } from "lucide-react";
import Link from "next/link";

import { PartnersCarousel } from "@/components/partners-carousel";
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
    <div className="container-shell py-12 sm:py-16">
      <section className="surface-card border-primary/20 bg-gradient-to-br from-white via-surface to-white p-7 sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Itinerario formativo</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Programa del posgrado</h1>
        <p className="mt-4 max-w-3xl text-muted sm:text-lg">
          Un recorrido intensivo, presencial y clínicamente orientado para fisioterapeutas que buscan profundizar en columna y neuroeje con criterios de alta precisión.
        </p>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        {pillars.map(({ icon: Icon, title, description }) => (
          <article key={title} className="surface-card p-5">
            <div className="inline-flex rounded-xl border border-primary/20 bg-primary/10 p-2">
              <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
            </div>
            <h2 className="mt-3 text-lg font-semibold">{title}</h2>
            <p className="mt-2 text-sm text-muted">{description}</p>
          </article>
        ))}
      </section>

      <section className="mt-10">
        <div className="grid gap-4 lg:grid-cols-2">
          {modules.map((module, index) => {
            const speaker = speakers.find((item) => item.id === module.speakerId);

            return (
              <article key={module.slug} className="surface-card surface-card-hover p-5">
                <p className="text-sm font-semibold text-primary">Módulo {index + 1} · {module.dates}</p>
                <h2 className="mt-1 text-xl font-semibold">{module.title}</h2>
                <p className="mt-1 text-sm text-muted">Docente: {speaker?.name ?? "Por definir"}</p>
                <p className="mt-3 text-sm text-muted">{module.summary}</p>
                <Link href={`/programa/${module.slug}`} className="mt-4 inline-flex items-center text-sm font-semibold text-primary hover:underline">
                  Ver estructura del módulo
                  <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mt-12">
        <PartnersCarousel title="Empresas colaboradoras del programa" />
      </section>

      <section className="mt-12 rounded-3xl border border-primary/25 bg-white p-7 sm:p-10">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">¿Quieres reservar plaza?</h2>
        <p className="mt-3 text-muted">Precio y horarios detallados: consultar por WhatsApp.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <WhatsAppLink label={ctaByIndex(0)} />
          <WhatsAppLink label={ctaByIndex(1)} className="button-secondary" />
        </div>
      </section>
    </div>
  );
}
