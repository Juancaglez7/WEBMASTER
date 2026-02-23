import { Cpu, FlaskConical, Layers3 } from "lucide-react";
import Link from "next/link";

import { PartnersCarousel } from "@/components/partners-carousel";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { modules } from "@/data/modules";
import { speakers } from "@/data/speakers";
import { ctaByIndex } from "@/lib/whatsapp";

export default function ProgramPage() {
  return (
    <div className="container-shell py-12 sm:py-16">
      <section>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Programa formativo</h1>
        <p className="mt-4 max-w-3xl text-muted">
          Itinerario premium-tech con formación presencial en Madrid, orientada a razonamiento clínico, práctica aplicada y uso de tecnología en consulta.
        </p>
      </section>

      <section className="mt-9 grid gap-4 md:grid-cols-3">
        <article className="surface-card p-5">
          <Layers3 className="h-5 w-5 text-primary" aria-hidden="true" />
          <h2 className="mt-3 text-lg font-semibold">Metodología estructurada</h2>
          <p className="mt-2 text-sm text-muted">Secuencia progresiva por competencias clínicas para máxima transferencia asistencial.</p>
        </article>
        <article className="surface-card p-5">
          <FlaskConical className="h-5 w-5 text-primary" aria-hidden="true" />
          <h2 className="mt-3 text-lg font-semibold">Casos clínicos reales</h2>
          <p className="mt-2 text-sm text-muted">Aplicación de técnicas y toma de decisiones en escenarios frecuentes de consulta.</p>
        </article>
        <article className="surface-card p-5">
          <Cpu className="h-5 w-5 text-primary" aria-hidden="true" />
          <h2 className="mt-3 text-lg font-semibold">Integración tecnológica</h2>
          <p className="mt-2 text-sm text-muted">Uso de herramientas avanzadas para mejorar precisión, seguridad y resultados clínicos.</p>
        </article>
      </section>

      <section className="mt-10">
        <div className="grid gap-4 lg:grid-cols-2">
          {modules.map((module, index) => {
            const speaker = speakers.find((item) => item.id === module.speakerId);

            return (
              <article key={module.slug} className="surface-card surface-card-hover p-5">
                <p className="text-sm font-semibold text-primary">{module.dates}</p>
                <h2 className="mt-1 text-xl font-semibold">{module.title}</h2>
                <p className="mt-1 text-sm text-muted">Docente: {speaker?.name ?? "Por definir"}</p>
                <p className="mt-3 text-sm text-muted">{module.summary}</p>
                <Link href={`/programa/${module.slug}`} className="mt-4 inline-flex items-center text-sm font-semibold text-primary hover:underline">
                  Ver módulo {index + 1}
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
