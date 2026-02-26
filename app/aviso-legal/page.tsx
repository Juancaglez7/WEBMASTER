import { SectionWrapper } from "@/components/section-wrapper";

export default function LegalPage() {
  return (
    <SectionWrapper tone="mist" pattern>
      <article className="surface-card p-7 sm:p-10">
        <h1 className="editorial-title text-4xl font-bold sm:text-5xl">Aviso legal</h1>
        <p className="mt-4 text-muted">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec sodales, neque in finibus luctus, sem neque consequat ipsum, in cursus ligula justo eget quam.</p>
        <h2 className="mt-8 text-xl font-semibold">Datos identificativos</h2>
        <p className="mt-2 text-muted">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis eget felis vulputate, tincidunt velit at, posuere dui. Vivamus at blandit sem.</p>
        <h2 className="mt-8 text-xl font-semibold">Condiciones de uso</h2>
        <p className="mt-2 text-muted">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vel bibendum lectus. Nulla vestibulum lectus a erat laoreet, vitae porttitor justo semper.</p>
        <h2 className="mt-8 text-xl font-semibold">Propiedad intelectual</h2>
        <p className="mt-2 text-muted">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis vel sem a nisl fermentum placerat. Proin iaculis turpis mauris, non tempus turpis sagittis eu.</p>
      </article>
    </SectionWrapper>
  );
}
