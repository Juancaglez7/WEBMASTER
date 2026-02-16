import { MessageCircle } from "lucide-react";

import { ctaByIndex, getWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 rounded-full border border-primary bg-primary px-4 py-3 text-sm font-semibold text-white shadow-premium transition hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      style={{ bottom: "calc(env(safe-area-inset-bottom) + 16px)" }}
      aria-label="Abrir WhatsApp para solicitar información"
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span className="hidden sm:inline">{ctaByIndex(1)}</span>
      <span className="sm:hidden">WhatsApp</span>
    </a>
  );
}
