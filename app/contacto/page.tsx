import { Mail, Phone } from "lucide-react";

import { WhatsAppLink } from "@/components/whatsapp-link";
import { ctaByIndex } from "@/lib/whatsapp";

export default function ContactPage() {
  return (
    <div className="container-shell py-12 sm:py-16">
      <section className="surface-card mx-auto max-w-3xl border-primary/20 p-8 text-center shadow-premium sm:p-12">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Contacto y preinscripción</h1>
        <p className="mx-auto mt-4 max-w-2xl text-muted">
          La vía principal de contacto es WhatsApp para resolver dudas y gestionar tu reserva de plaza.
        </p>
        <div className="mt-8 flex justify-center">
          <WhatsAppLink label={ctaByIndex(1)} className="button-primary w-full max-w-xs text-base" />
        </div>
      </section>

      <section className="mx-auto mt-8 grid max-w-3xl gap-4 sm:grid-cols-2">
        <article className="surface-card p-5">
          <div className="inline-flex rounded-lg border border-border bg-surface p-2">
            <Mail className="h-5 w-5 text-primary" aria-hidden="true" />
          </div>
          <h2 className="mt-3 font-semibold">Email</h2>
          <p className="mt-1 text-sm text-muted">Placeholder opcional</p>
        </article>
        <article className="surface-card p-5">
          <div className="inline-flex rounded-lg border border-border bg-surface p-2">
            <Phone className="h-5 w-5 text-primary" aria-hidden="true" />
          </div>
          <h2 className="mt-3 font-semibold">Teléfono</h2>
          <p className="mt-1 text-sm text-muted">Placeholder opcional</p>
        </article>
      </section>
    </div>
  );
}
