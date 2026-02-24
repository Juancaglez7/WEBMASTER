import { modules } from "./modules";

type ModuleDetail = {
  intro: string;
  image: string;
  objectives: string[];
  learnings: string[];
  clinicalApplication: string;
  methodology: string;
};

const baseDetail: ModuleDetail = {
  intro:
    "Contenido provisional en revisión editorial. Este módulo está diseñado con enfoque clínico aplicado y transferencia inmediata a consulta.",
  image: "/hero-columna.jpg",
  objectives: [
    "Consolidar criterios de valoración y toma de decisiones clínicas.",
    "Aplicar protocolos actualizados con seguridad y precisión terapéutica.",
    "Integrar herramientas prácticas para casos complejos del neuroeje."
  ],
  learnings: [
    "Framework de razonamiento clínico paso a paso.",
    "Selección de técnicas según perfil del paciente.",
    "Indicadores de progresión y ajuste de tratamiento."
  ],
  clinicalApplication:
    "Se trabajarán supuestos clínicos tipo para trasladar el contenido al día a día asistencial con un enfoque estructurado y reproducible.",
  methodology:
    "Seminario presencial con explicación teórico-práctica, demostración guiada y bloques de aplicación clínica por escenarios."
};

export const moduleDetails: Record<string, ModuleDetail> = {
  "evaluacion-y-patologia": {
    ...baseDetail,
    intro:
      "Módulo orientado a la evaluación funcional y clasificación clínica de patología vertebral para establecer planes terapéuticos sólidos."
  },
  "terapia-manual": {
    ...baseDetail,
    intro:
      "Módulo centrado en terapia manual contemporánea aplicada al paciente con dolor de columna en contexto clínico real."
  },
  "ejercicio-activo": {
    ...baseDetail,
    intro:
      "Módulo orientado a la planificación de ejercicio terapéutico y readaptación funcional con criterios objetivos de progresión."
  },
  sonoanatomia: {
    ...baseDetail,
    intro:
      "Módulo de sonoanatomía aplicada para mejorar precisión clínica en valoración e intervención del neuroeje y estructuras asociadas."
  },
  "epi-y-nmg-lumbosacra": {
    ...baseDetail,
    intro:
      "Módulo de técnicas invasivas ecoguiadas en región lumbosacra con protocolos de indicación, seguridad y dosificación clínica."
  },
  "epi-y-nmg-cervical-y-torax": {
    ...baseDetail,
    intro:
      "Módulo de abordaje invasivo ecoguiado en segmento cervical y tórax, con especial atención al control de riesgo clínico."
  },
  "integracion-de-tecnologia-en-casos-clinicos": {
    ...baseDetail,
    intro:
      "Módulo final de integración tecnológica para resolución de casos complejos con enfoque práctico y razonamiento multidimensional."
  }
};

export const getModuleDetail = (slug: string) => moduleDetails[slug] ?? baseDetail;

export const moduleDetailSlugs = modules.map((module) => module.slug);
