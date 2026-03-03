# Progress Log

## 2026-02-26

### Implementado

- Sustitución del texto visible `by Zoi Spine Program` por `Zoi Institute` en hero, cabecera y footer, además de actualización del `metadata.title`.
- Nueva sección `Sede del programa` en Home, insertada entre calendario y equipo docente, con dirección, mapa responsive y CTA a Google Maps.
- Ajuste de copy visible para eliminar referencias a “posgrado no universitario” y mantener la nomenclatura unificada como “posgrado”.
- Sustitución del fade por overlays del carrusel de colaboradores por una solución con `mask-image` en viewport para evitar cortes y líneas en bordes.
- Actualización del hero de Home con nuevo asset optimizado `public/hero-home.jpg` y render estable en fondo de hero.
- Sustitución del logo principal por `public/branding/zoi-institute-v2.jpeg`.
- Sustitución del logo colaborador `Evophis` por versión SVG y alta del nuevo colaborador `BPS`.
- Corrección del naming de docente: `Xavi Grevol`.
- Refactor del bloque de partners con jerarquía en dos niveles: principales estáticos y carrusel secundario de colaboradores.
- Integración de nuevos colaboradores `Docsave` y `Evophis` en el carrusel.
- Sustitución del logo de cabecera por `Zoi Institute` y reorganización de assets en `public/branding/`.
- Replanteamiento del bloque "Calendario de módulos" hacia un layout editorial en grid con mayor coherencia visual y legibilidad.
- Refactor visual global con línea editorial clínica-premium y menor uniformidad entre secciones.
- Nueva base de componentes reutilizables: `SectionWrapper`, `DecorativeShape`, `AnimatedReveal`, `AnimatedCard` y utilitario `cn`.
- Integración de Framer Motion para animaciones de entrada en scroll y microinteracciones de cards/FAQ.
- Hero reforzado con gradiente dinámico, mayor impacto tipográfico y CTA secundario ghost con blur.
- Beneficios reorganizados con jerarquía visual asimétrica (primer bloque ampliado) y variaciones entre cards.
- Calendario actualizado con rail visual de fechas, mayor foco en badges y hover más expresivo.
- FAQ transformado de acordeón largo a tarjetas interactivas agrupadas por temática.
- Página de módulo mejorada con mini card del docente bajo título y sidebar sticky en desktop.
- Home de docentes refinada con bloque destacado para dirección del programa y variaciones en cards iniciales.
- Página de contacto transformada en bloque visual prioritario con fondo diferenciado y CTA principal reforzado.
- Eliminación de referencias al dossier en la interfaz pública.
- Integración de contenidos de seminarios a la capa de datos (`data/module-details.ts`) desde documentación PDF interna.
- Corrección del error 404 en rutas de detalle de módulo (`/programa/[slug]`) por adaptación a `params` asíncronos en Next.js 16.
- Conversión de CTAs de "Ver módulo/detalle" a estilo botón para mayor consistencia de interfaz.
- Incorporación de nuevo logo colaborador `Gregopain` al carrusel dinámico de partners.
- Descarga y optimización local de imágenes representativas por módulo en `public/modules/`.
- Sustitución de imágenes remotas por rutas locales para mejorar tiempos de carga y evitar dependencia externa.
- Consolidación del flujo de ingesta privada para PDFs en `private/intake/seminarios/` (no público, excluido de Git).

### Validación

- Verificación de estado de rutas y navegación dinámica en desarrollo local.
- Verificación de tipos: `npx tsc --noEmit` sin errores.
- Build no validable en este entorno del agente por restricción de red al resolver Google Fonts con `next/font`.

## 2026-02-24

### Implementado

- Rediseño de frontend orientado a diferenciar la estética del sitio y evitar apariencia genérica.
- Home reconstruida con mejor jerarquía visual, composición editorial y bloques de conversión más sólidos.
- Página de Programa renovada para mantener coherencia visual con Home y reforzar lectura por módulos.
- Cabecera refinada con navegación en cápsula, marca secundaria y mejor presencia global.
- Ajustes del sistema visual en `app/globals.css` (fondos, radios, sombras y estilo de botones).
- Actualización tipográfica en layout para elevar personalidad visual de la interfaz.

### Validación

- Build de producción verificado sin errores tras el rediseño.

## 2026-02-23

### Implementado

- Actualización de naming oficial del programa a "Posgrado en Fisioterapia Integrativa y Abordaje Clínico del Neuroeje · by zoi spine program".
- Integración de imágenes reales del equipo docente en Home y en `/ponentes`.
- Ajuste de recorte de imágenes a formato cuadrado (`aspect-square`) con foco facial por docente.
- Creación de carrusel dinámico de empresas colaboradoras y reutilización en Home y `/programa`.
- Capa de datos de partners añadida en `data/partners.ts`.
- Terminología de interfaz unificada: "docentes" en navegación, módulos y secciones.
- Revisión editorial de roles y biografías de docentes para homogeneizar tono y corregir acentuación.
- Ajuste de cabecera: más presencia del logo, eliminación de texto junto al logo y retirada de enlace duplicado a Inicio.
- Corrección de branding a "by Zoi Spine Program" en capas clave.
- FAQ ampliado con más preguntas y respuestas provisionales para validar la estructura de contenido.
- Estructura de detalle de módulos enriquecida en `/programa/[slug]` con bloques provisionales y soporte de datos en `data/module-details.ts`.

### Validación

- Build de producción verificado sin errores tras los cambios de contenido y UI.

## 2026-02-16

### Implementado

- Setup completo de proyecto Next.js + TypeScript + Tailwind.
- Estructura de datos en `/data` para módulos y docentes.
- Rutas principales y ruta dinámica `/programa/[slug]`.
- Integración de CTAs WhatsApp en hero, secciones, páginas internas y botón flotante.
- Home completa con hero, beneficios, calendario, docentes, FAQs y CTA final.
- Páginas de programa, detalle módulo, docentes, contacto y legales.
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
- Integrar analítica de conversiones (eventos de CTA WhatsApp).
