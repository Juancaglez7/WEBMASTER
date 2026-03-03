import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import Link from "next/link";

import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { SiteHeader } from "@/components/site-header";

import "./globals.css";

const bodyFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body"
});

const headingFont = Inter_Tight({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-heading"
});

export const metadata: Metadata = {
  title: "Posgrado en Fisioterapia Integrativa y Abordaje Clínico del Neuroeje | by Zoi Spine Program",
  description:
    "Formación presencial para fisioterapeutas enfocada en tratamientos de columna vertebral y aplicabilidad clínica."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${bodyFont.variable} ${headingFont.variable} min-h-screen font-sans`}>
        <style>{`
          h1,h2,h3,h4,.font-heading {
            font-family: var(--font-heading), sans-serif;
            font-weight: 700;
            letter-spacing: -0.02em;
            line-height: 1.1;
          }
          body,p,span,button,a,li,.font-body {
            font-family: var(--font-body), sans-serif;
          }
        `}</style>
        <SiteHeader />
        <main>{children}</main>
        <footer className="border-t border-border bg-white">
          <div className="container-shell flex flex-col gap-3 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>Posgrado en Fisioterapia Integrativa y Abordaje Clínico del Neuroeje · by Zoi Spine Program.</p>
            <div className="flex items-center gap-4">
              <Link href="/privacidad" className="hover:text-primary">
                Privacidad
              </Link>
              <Link href="/aviso-legal" className="hover:text-primary">
                Aviso legal
              </Link>
            </div>
          </div>
        </footer>
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
