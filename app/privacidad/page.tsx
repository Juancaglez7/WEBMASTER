import { SectionWrapper } from "@/components/section-wrapper";

export default function PrivacyPage() {
  return (
    <SectionWrapper tone="white">
      <article className="surface-card p-7 sm:p-10">
        <h1 className="editorial-title text-4xl font-bold sm:text-5xl">Política de privacidad</h1>
        <p className="mt-4 text-muted">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sodales ultricies ullamcorper. Maecenas vitae purus at est tristique feugiat.</p>
        <h2 className="mt-8 text-xl font-semibold">Responsable del tratamiento</h2>
        <p className="mt-2 text-muted">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed in ullamcorper justo. Morbi semper vitae urna ut interdum. Curabitur tincidunt sem in eros ultrices.</p>
        <h2 className="mt-8 text-xl font-semibold">Finalidad y base jurídica</h2>
        <p className="mt-2 text-muted">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Nunc commodo ligula id tristique faucibus. Pellentesque habitant morbi tristique.</p>
        <h2 className="mt-8 text-xl font-semibold">Conservación de datos</h2>
        <p className="mt-2 text-muted">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean non pretium magna. Donec pulvinar consequat sapien, quis suscipit lacus vehicula non.</p>
      </article>
    </SectionWrapper>
  );
}
