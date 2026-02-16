import { MessageCircle } from "lucide-react";
import Link from "next/link";

import { getWhatsAppUrl } from "@/lib/whatsapp";

type WhatsAppLinkProps = {
  label: string;
  className?: string;
};

export function WhatsAppLink({ label, className }: WhatsAppLinkProps) {
  return (
    <Link
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className={className ?? "button-primary"}
      aria-label={`${label} por WhatsApp`}
    >
      <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
      {label}
    </Link>
  );
}
