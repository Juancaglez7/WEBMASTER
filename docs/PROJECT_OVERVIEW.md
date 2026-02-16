# Project Overview

## Resumen

Landing informativa para conversión a WhatsApp de Fisio Advance by Zoi, un postgrado de fisioterapia especializado en columna vertebral (presencial en Madrid, no universitario).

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
- `data/speakers.ts`: ponentes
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

- `public/logo-master.svg`: logo de cabecera
- `public/hero-columna.jpg`: imagen hero relacionada con temática clínica

## Notas de continuidad

- El botón "Descargar dossier" está preparado pero deshabilitado.
- Precio y horarios se mantienen como "Consultar por WhatsApp" en todo el sitio.
