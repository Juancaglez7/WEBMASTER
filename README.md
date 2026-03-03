# MVP Web informativa - Posgrado en Fisioterapia Integrativa y Abordaje Clínico del Neuroeje (Madrid)

## Arranque

```bash
npm install
npm run dev -- --hostname localhost --port 3001
```

La app quedará disponible en `http://localhost:3001`.

## Dónde cambiar WhatsApp

1. Copia `.env.example` a `.env.local`.
2. Define:

```env
WHATSAPP_NUMBER="34XXXXXXXXX"
```

3. La lógica del enlace está en `lib/whatsapp.ts`.

## Dónde editar datos

- Módulos/calendario: `data/modules.ts`
- Docentes: `data/speakers.ts`
- Tipos compartidos: `data/types.ts`

Relación entre módulos y docentes por `speakerId`.

## Estructura de páginas

- `/` Home
- `/programa` listado de módulos
- `/programa/[slug]` detalle dinámico por módulo
- `/ponentes` listado de docentes y módulos asociados
- `/contacto` CTA principal de WhatsApp
- `/privacidad` y `/aviso-legal`

## Assets principales

- Logo de cabecera: `public/branding/zoi-institute-v2.jpeg`
- Imagen hero home: `public/hero-home.jpg`
- Imágenes de módulos: `public/modules/*.jpg`
- Logos de colaboradores: `public/partners/*`

## Documentación de continuidad

- Índice docs: `docs/README.md`
- Arquitectura: `docs/PROJECT_OVERVIEW.md`
- Progreso histórico: `docs/PROGRESS.md`
- Operación del proyecto: `docs/RUNBOOK.md`
- Próximos pasos: `docs/BACKLOG.md`
- Versionado y rollback: `docs/VERSIONING.md`

## Control de versiones (snapshots)

```bash
# listar versiones guardadas
npm run version:list

# crear snapshot estable (tag)
npm run version:create -- 0.2.0 "Descripción corta"
git push origin main --tags

# recuperar una versión en rama de rollback
npm run version:restore -- v0.1.0
```

## Checklist de iteración

- Completar contenido final por módulo (`objetivos`, `qué aprenderás`, `aplicación clínica`).
- Sustituir placeholders por fotos reales del equipo docente y branding.
- Conectar analítica de conversiones (clics WhatsApp, scroll, CTA por sección).
