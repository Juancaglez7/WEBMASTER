# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

- Sustitución de las referencias visibles `by Zoi Spine Program` por `Zoi Institute` en hero, cabecera, metadata y footer.
- Nueva sección `Sede del programa` en Home con dirección de Helios Electromedicina, mapa responsive embebido y CTA a Google Maps.
- Eliminación de referencias visibles a “posgrado no universitario” para unificar el copy simplemente como “posgrado”.
- Corrección técnica del fade del carrusel de “Otras marcas colaboradoras” usando `mask-image` en el viewport para evitar cortes visibles en bordes.
- Actualización del hero de Home con nuevo asset optimizado `public/hero-home.jpg` usando fondo visual estable para escritorio y móvil.
- Sustitución del logo de cabecera por `public/branding/zoi-institute-v2.jpeg`.
- Sustitución de `Evophis` a SVG y alta del nuevo colaborador `BPS` en el carrusel.
- Corrección del naming del docente `Xavi Grevol`.
- Refinado del bloque de partners en dos niveles: panel estático de principales (EPI, Helios, Storz) + carrusel homogéneo para resto de colaboradores.
- Incorporación de nuevos logos de colaboradores (`Docsave`, `Evophis`) en `data/partners.ts`.
- Actualización del logo de cabecera a `Zoi Institute` y reorganización del asset en `public/branding/zoi-institute-v2.jpeg`.
- Refactor del bloque "Calendario de módulos" en Home a grid editorial cohesionado dentro de contenedor blanco (sin timeline).
- Refactor visual global con identidad editorial-clínica premium (sin cambios estructurales de páginas ni contenido).
- Hero rediseñado a pantalla completa con overlay dinámico, jerarquía tipográfica reforzada y CTA secundario estilo ghost/blur.
- Sistema de secciones reutilizable con variaciones de fondo y shapes decorativas (`SectionWrapper`, `DecorativeShape`).
- Integración de animaciones suaves con Framer Motion para aparición en scroll y micro-hover.
- Sustitución del bloque FAQ por tarjetas interactivas agrupadas ("Sobre el programa" / "Sobre inscripción") con despliegue animado.
- Mejora de páginas de módulo con mini card de docente y sidebar sticky en desktop.
- Refuerzo visual de beneficios, calendario (línea vertical de fechas), docentes (destacado de dirección) y contacto.
- Eliminación de toda referencia funcional y visual al dossier en la web pública.
- Integración de contenidos reales por seminario en `data/module-details.ts` a partir de los PDFs de programa.
- Corrección de 404 en páginas dinámicas `/programa/[slug]` (ajuste de `params` asíncronos en Next.js 16).
- Sustitución de enlaces de detalle por botones en Home, Programa y "Otros módulos".
- Alta del nuevo partner `Gregopain` en el carrusel dinámico.
- Descarga local de imágenes de módulos en `public/modules` y conexión por slug para mejorar carga y estabilidad.
- Ruta privada de ingesta confirmada para documentación sensible: `private/intake/seminarios/`.
- Renombrado de marca a "Posgrado en Fisioterapia Integrativa y Abordaje Clínico del Neuroeje · by Zoi Spine Program".
- Integración de imágenes reales del equipo docente en Home y página de docentes.
- Nuevo carrusel dinámico de empresas colaboradoras en Home y Programa.
- Sustitución global de la terminología "ponentes" por "docentes".
- Unificación editorial de roles y biografías con acentuación y tono profesional homogéneo.
- Ajustes de cabecera: más presencia del logo, eliminación de texto junto al logo y retirada de enlace duplicado a Inicio.
- Ampliación de sección FAQ con mayor profundidad de contenido y placeholders editoriales.
- Estructura extendida de páginas de módulo con bloques provisionales de introducción, objetivos, aprendizajes, aplicación clínica y metodología.
- Rediseño visual de frontend en Home y Programa con dirección editorial, nueva jerarquía tipográfica y lenguaje UI más distintivo.
- Revisión de sistema visual global (tokens, superficies, botones y fondo) para reducir apariencia genérica.

## [v0.1.0] - 2026-02-16

- Initial MVP of Fisio Advance by Zoi.
- Next.js + TypeScript + Tailwind setup.
- WhatsApp-first conversion flow.
- Dynamic module pages and docs baseline.
