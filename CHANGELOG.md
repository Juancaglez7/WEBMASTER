# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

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
