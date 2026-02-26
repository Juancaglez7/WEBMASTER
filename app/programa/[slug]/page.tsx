import { ArrowLeft, Stethoscope } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AnimatedCard } from "@/components/animated-card";
import { AnimatedReveal } from "@/components/animated-reveal";
import { SectionWrapper } from "@/components/section-wrapper";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { getModuleDetail } from "@/data/module-details";
import { modules } from "@/data/modules";
import { speakers } from "@/data/speakers";
import { ctaByIndex } from "@/lib/whatsapp";

type ModulePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return modules.map((module) => ({ slug: module.slug }));
}

function SpeakerMiniCard({ name, role, image, imagePosition }: { name: string; role: string; image: string; imagePosition?: string }) {
  return (
    <article className="rounded-2xl border border-border/90 bg-surface p-3 shadow-card">
      <div className="flex items-center gap-3">
        <div className="relative h-14 w-14 overflow-hidden rounded-full border border-border bg-white">
          <Image src={image} alt={name} fill className="object-cover" style={{ objectPosition: imagePosition ?? "50% 18%" }} />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold leading-tight">{name}</p>
          <p className="mt-1 text-xs text-muted">{role}</p>
        </div>
      </div>
    </article>
  );
}

export default async function ModulePage({ params }: ModulePageProps) {
  const { slug } = await params;
  const currentModule = modules.find((module) => module.slug === slug);

  if (!currentModule) {
    notFound();
  }

  const speaker = speakers.find((item) => item.id === currentModule.speakerId);
  const detail = getModuleDetail(currentModule.slug);
  const relatedModules = modules.filter((module) => module.slug !== currentModule.slug);

  return (
    <div>
      <SectionWrapper tone="white" shape>
        <Link href="/programa" className="inline-flex items-center text-sm font-semibold text-primary hover:underline">
          <ArrowLeft className="mr-1 h-4 w-4" aria-hidden="true" />
          Volver al programa
        </Link>

        <AnimatedReveal className="mt-6">
          <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
            <section className="surface-card p-7 sm:p-10">
              <p className="inline-flex rounded-full border border-border bg-surface px-2.5 py-1 text-xs font-semibold text-muted">{currentModule.dates}</p>
              <h1 className="editorial-title mt-4 text-5xl font-bold sm:text-6xl">{currentModule.title}</h1>
              <div className="mt-4 max-w-md">
                {speaker ? (
                  <SpeakerMiniCard
                    name={speaker.name}
                    role={speaker.role}
                    image={speaker.image}
                    imagePosition={speaker.imagePosition}
                  />
                ) : (
                  <p className="text-muted">Docente: Por definir</p>
                )}
              </div>
              <p className="mt-4 max-w-3xl text-sm text-muted sm:text-base">{detail.intro}</p>

              <div className="relative mt-7 h-64 overflow-hidden rounded-2xl border border-border bg-surface sm:h-72">
                <Image
                  src={detail.image}
                  alt={`Imagen provisional del módulo ${currentModule.title}`}
                  fill
                  className="object-cover"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-transparent" />
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-3">
                <article className="rounded-2xl border border-border bg-surface p-4">
                  <h2 className="text-lg font-semibold">Objetivos</h2>
                  <ul className="mt-2 space-y-2 text-sm text-muted">
                    {detail.objectives.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </article>
                <article className="rounded-2xl border border-border bg-surface p-4">
                  <h2 className="text-lg font-semibold">Qué aprenderás</h2>
                  <ul className="mt-2 space-y-2 text-sm text-muted">
                    {detail.learnings.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </article>
                <article className="rounded-2xl border border-border bg-surface p-4">
                  <h2 className="text-lg font-semibold">Aplicación clínica</h2>
                  <p className="mt-2 text-sm text-muted">{detail.clinicalApplication}</p>
                </article>
              </div>

              <article className="mt-4 rounded-2xl border border-border bg-surface p-4">
                <h2 className="text-lg font-semibold">Metodología del módulo</h2>
                <p className="mt-2 text-sm text-muted">{detail.methodology}</p>
              </article>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <WhatsAppLink label={ctaByIndex(0)} />
                <WhatsAppLink label={ctaByIndex(1)} className="button-secondary" />
              </div>
            </section>

            <aside className="hidden lg:block">
              <div className="sticky top-24 space-y-3">
                {speaker ? (
                  <article className="surface-card border-primary/25 bg-gradient-to-br from-white to-surface p-5">
                    <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                      <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
                      Docente del módulo
                    </p>
                    <SpeakerMiniCard
                      name={speaker.name}
                      role={speaker.role}
                      image={speaker.image}
                      imagePosition={speaker.imagePosition}
                    />
                  </article>
                ) : null}
                <article className="surface-card p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Inscripción</p>
                  <p className="mt-2 text-sm text-muted">Precio y horarios detallados: consultar por WhatsApp.</p>
                  <div className="mt-4 grid gap-2">
                    <WhatsAppLink label={ctaByIndex(0)} />
                    <WhatsAppLink label={ctaByIndex(1)} className="button-secondary" />
                  </div>
                </article>
              </div>
            </aside>
          </div>
        </AnimatedReveal>
      </SectionWrapper>

      <SectionWrapper tone="mist" pattern>
        <AnimatedReveal>
          <h2 className="editorial-title text-3xl font-bold tracking-tight sm:text-4xl">Otros módulos</h2>
        </AnimatedReveal>
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          {relatedModules.map((module, index) => (
            <AnimatedCard key={module.slug} delay={index * 0.04}>
              <article className="surface-card surface-card-hover h-full p-5">
                <p className="inline-flex rounded-full border border-border bg-surface px-2.5 py-1 text-xs font-semibold text-muted">{module.dates}</p>
                <h3 className="mt-3 text-lg font-semibold">{module.title}</h3>
                <Link href={`/programa/${module.slug}`} className="button-secondary mt-4">
                  Ver detalle
                </Link>
              </article>
            </AnimatedCard>
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
