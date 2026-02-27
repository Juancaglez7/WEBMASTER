# Project Overview

## Resumen

Landing informativa para conversión a WhatsApp del Posgrado en Fisioterapia Integrativa y Abordaje Clínico del Neuroeje, formación presencial en Madrid (no universitaria).

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- `next/font` (Manrope + Inter)
- `lucide-react` para iconografía

## Objetivo de negocio

- Conversión principal: clic a WhatsApp.
- CTA repetido en hero, secciones clave, footer visual y botón flotante.
- Copy alterno de CTA: "Solicita información" y "Reserva tu plaza".

## Arquitectura

### Datos

- `data/modules.ts`: módulos y calendario
- `data/speakers.ts`: docentes
- `data/types.ts`: tipos compartidos

Relación por `speakerId`.

### Utilidades

- `lib/whatsapp.ts`
  - construye URL `wa.me`
  - centraliza mensaje prefijado
  - alterna copys CTA

### Componentes comunes

- `components/site-header.tsx`
- `components/floating-whatsapp.tsx`
- `components/whatsapp-link.tsx`
- `components/section-wrapper.tsx`
- `components/animated-reveal.tsx`
- `components/animated-card.tsx`
- `components/faq-cards.tsx`

### Rutas

- `/`
- `/programa`
- `/programa/[slug]` (SSG con `generateStaticParams`)
- `/ponentes`
- `/contacto`
- `/privacidad`
- `/aviso-legal`

## Branding y UI

- Color principal: `#12a696`
- Tokens CSS en `app/globals.css`: `primary`, `surface`, `text`, `border`, `muted`
- Estilo premium: cards con borde 1px, sombras suaves y fondos alternos
- Mobile-first + safe-area para botón flotante

## Assets

- `public/branding/zoi-institute.jpeg`: logo de cabecera
- `public/hero-columna.jpg`: imagen hero relacionada con temática clínica
- `public/modules/*.jpg`: imágenes representativas por módulo
- `public/partners/*`: logos de empresas colaboradoras

## Notas de continuidad

- Precio y horarios se mantienen como "Consultar por WhatsApp" en todo el sitio.
