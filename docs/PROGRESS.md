# Progress Log

## 2026-02-16

### Implementado

- Setup completo de proyecto Next.js + TypeScript + Tailwind.
- Estructura de datos en `/data` para módulos y ponentes.
- Rutas principales y ruta dinámica `/programa/[slug]`.
- Integración de CTAs WhatsApp en hero, secciones, páginas internas y botón flotante.
- Home completa con hero, beneficios, calendario, ponentes, FAQs y CTA final.
- Páginas de programa, detalle módulo, ponentes, contacto y legales.
- README inicial de arranque y edición de datos.

### Seguridad y compatibilidad

- Migración de `next` a `16.1.6` para resolver vulnerabilidad crítica reportada en rama 14.x.
- Actualización a `react`/`react-dom` 19.2.
- Ajuste de tipos a `@types/react`/`@types/react-dom` 19.
- Añadida página `app/not-found.tsx` para compatibilidad completa en build.
- Verificación: `npm audit` sin vulnerabilidades.

### Última iteración visual

- Reemplazado placeholder del header por logo (`public/logo-master.svg`).
- Añadida imagen temática real en hero (`public/hero-columna.jpg`).
- Documentación operativa ampliada en `docs/`.

### Pendiente

- Revisar y sustituir imagen hero por asset definitivo de marca/licencia final.
- Cargar dossier real en `public/dossier.pdf` y habilitar botón.
- Integrar analítica de conversiones (eventos de CTA WhatsApp).
