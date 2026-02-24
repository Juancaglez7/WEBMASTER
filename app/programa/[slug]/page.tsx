import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { WhatsAppLink } from "@/components/whatsapp-link";
import { getModuleDetail } from "@/data/module-details";
import { modules } from "@/data/modules";
import { speakers } from "@/data/speakers";
import { ctaByIndex } from "@/lib/whatsapp";

type ModulePageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return modules.map((module) => ({ slug: module.slug }));
}

export default function ModulePage({ params }: ModulePageProps) {
  const currentModule = modules.find((module) => module.slug === params.slug);

  if (!currentModule) {
    notFound();
  }

  const speaker = speakers.find((item) => item.id === currentModule.speakerId);
  const detail = getModuleDetail(currentModule.slug);
  const relatedModules = modules.filter((module) => module.slug !== currentModule.slug);

  return (
    <div className="container-shell py-12 sm:py-16">
      <Link href="/programa" className="inline-flex items-center text-sm font-semibold text-primary hover:underline">
        <ArrowLeft className="mr-1 h-4 w-4" aria-hidden="true" />
        Volver al programa
      </Link>

      <section className="mt-6 surface-card p-7 sm:p-10">
        <p className="text-sm font-semibold text-primary">{currentModule.dates}</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">{currentModule.title}</h1>
        <p className="mt-3 text-muted">Docente: {speaker?.name ?? "Por definir"}</p>
        <p className="mt-3 max-w-3xl text-sm text-muted sm:text-base">{detail.intro}</p>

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
          <article className="rounded-xl border border-border bg-surface p-4">
            <h2 className="text-lg font-semibold">Objetivos</h2>
            <ul className="mt-2 space-y-2 text-sm text-muted">
              {detail.objectives.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </article>
          <article className="rounded-xl border border-border bg-surface p-4">
            <h2 className="text-lg font-semibold">Qué aprenderás</h2>
            <ul className="mt-2 space-y-2 text-sm text-muted">
              {detail.learnings.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </article>
          <article className="rounded-xl border border-border bg-surface p-4">
            <h2 className="text-lg font-semibold">Aplicación clínica</h2>
            <p className="mt-2 text-sm text-muted">{detail.clinicalApplication}</p>
          </article>
        </div>

        <article className="mt-4 rounded-xl border border-border bg-surface p-4">
          <h2 className="text-lg font-semibold">Metodología del módulo</h2>
          <p className="mt-2 text-sm text-muted">{detail.methodology}</p>
        </article>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <WhatsAppLink label={ctaByIndex(0)} />
          <WhatsAppLink label={ctaByIndex(1)} className="button-secondary" />
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Otros módulos</h2>
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          {relatedModules.map((module) => (
            <article key={module.slug} className="surface-card surface-card-hover p-5">
              <p className="text-sm font-semibold text-primary">{module.dates}</p>
              <h3 className="mt-1 text-lg font-semibold">{module.title}</h3>
              <Link href={`/programa/${module.slug}`} className="mt-3 inline-flex text-sm font-semibold text-primary hover:underline">
                Ver detalle
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
