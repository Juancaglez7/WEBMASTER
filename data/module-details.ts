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
    "Contenido en revisión editorial. Este módulo se orienta a la aplicación clínica real y a la transferencia directa en consulta.",
  image: "/hero-columna.jpg",
  objectives: [
    "Consolidar criterios de valoración y toma de decisiones clínicas.",
    "Aplicar protocolos actualizados con seguridad terapéutica.",
    "Integrar herramientas prácticas para casos complejos del neuroeje."
  ],
  learnings: [
    "Marco de razonamiento clínico estructurado.",
    "Selección de técnicas según perfil y fase del paciente.",
    "Criterios de progresión, control y seguimiento clínico."
  ],
  clinicalApplication:
    "Se trabajarán casos clínicos tipo para trasladar el contenido al día a día asistencial con un enfoque operativo y reproducible.",
  methodology:
    "Seminario presencial teórico-práctico con demostración, práctica guiada y resolución clínica por escenarios."
};

export const moduleDetails: Record<string, ModuleDetail> = {
  "evaluacion-y-patologia": {
    ...baseDetail,
    image: "/modules/evaluacion-y-patologia.jpg",
    intro:
      "Seminario 1 (José Antonio Martínez). Anatomía clínica y valoración funcional del raquis como base del razonamiento vertebral y de la toma de decisiones terapéuticas.",
    objectives: [
      "Dominar la anatomía clínica y palpatoria del eje axial por regiones.",
      "Aplicar test ortopédicos y análisis biomecánico con criterio clínico.",
      "Construir un razonamiento fisiopatológico útil para la intervención."
    ],
    learnings: [
      "Valoración específica de raquis cervical, torácico, lumbar y región sacro-coccígea.",
      "Interpretación de movilidad segmentaria y signos clínicos relevantes.",
      "Integración de tests dinámicos y ortopédicos para diagnóstico fisioterapéutico."
    ],
    clinicalApplication:
      "Aplicación práctica y resolución de casos para convertir hallazgos anatómico-funcionales en decisiones terapéuticas precisas desde la primera visita.",
    methodology:
      "Repaso anatomoclínico por regiones, práctica palpatoria, test ortopédicos y resolución clínica guiada."
  },
  "terapia-manual": {
    ...baseDetail,
    image: "/modules/terapia-manual.jpg",
    intro:
      "Seminario 2 (Xavi Grevoll). Terapia manual y manipulación vertebral con enfoque neurofisiológico y biomecánico, integrando puntos gatillo y punción seca cuando esté indicado.",
    objectives: [
      "Entender cuándo, por qué y para qué manipular en paciente vertebral.",
      "Aplicar técnicas HVLA con seguridad, precisión y criterio de indicación.",
      "Integrar el abordaje miofascial en el razonamiento clínico global."
    ],
    learnings: [
      "Técnicas manipulativas cervicales, torácicas, lumbares, sacroilíacas y costales.",
      "Control de vectores de fuerza, posicionamiento y contraindicaciones.",
      "Abordaje actualizado del síndrome de dolor miofascial por regiones."
    ],
    clinicalApplication:
      "Diseño de intervención manual según perfil clínico, combinando manipulación, trabajo miofascial y progresión terapéutica en escenarios reales.",
    methodology:
      "Bloque conceptual + demostración técnica + práctica guiada + integración clínica por casos."
  },
  "ejercicio-activo": {
    ...baseDetail,
    image: "/modules/ejercicio-activo.jpg",
    intro:
      "Seminario 3 (Juan Rouco). Entrenamiento de fuerza aplicado al neuroeje desde biomecánica, fisiología y programación clínica en patología vertebral.",
    objectives: [
      "Diferenciar capacidad de carga y tolerancia tisular en columna.",
      "Programar carga progresiva con criterios objetivos y clínicamente útiles.",
      "Individualizar el entrenamiento según patología y fase del paciente."
    ],
    learnings: [
      "Fundamentos de fuerza terapéutica y adaptación tisular vertebral.",
      "Biomecánica funcional del raquis y respuesta al estímulo mecánico.",
      "Valoración específica y monitorización objetiva de la progresión."
    ],
    clinicalApplication:
      "Aplicación en dolor lumbar inespecífico, hernia discal, estenosis lumbar, espondilólisis/espondilolistesis y dolor cervical mecánico con toma de decisiones basada en datos.",
    methodology:
      "Desarrollo por bloques (fundamentos, biomecánica, fisiología, valoración, programación y casos clínicos)."
  },
  sonoanatomia: {
    ...baseDetail,
    image: "/modules/sonoanatomia.jpg",
    intro:
      "Seminario 4 (Nando Soler). Ecografía avanzada del neuroeje para dominar sonoanatomía, exploración segmentaria e integración clínica.",
    objectives: [
      "Dominar la exploración ecográfica global del neuroeje como sistema continuo.",
      "Identificar referencias anatómicas seguras para intervencionismo ecoguiado.",
      "Correlacionar hallazgos ecográficos con clínica real del paciente."
    ],
    learnings: [
      "Exploración cervical (anterior y posterior), torácica, lumbar, sacroilíaca y subglútea.",
      "Visualización de plexos y trayectos neurales cervicales, lumbares y sacros.",
      "Ventanas ecográficas del disco intervertebral, límites y utilidad clínica."
    ],
    clinicalApplication:
      "Mejora de precisión diagnóstica e intervencionista en síndrome glúteo profundo, dolor sacroilíaco, clínica cervicobraquial y dolor dorsal/lumbar persistente.",
    methodology:
      "Bases físicas + anatomía segmentaria + exploración por regiones + integración clínica orientada a decisiones terapéuticas."
  },
  "epi-y-nmg-lumbosacra": {
    ...baseDetail,
    image: "/modules/epi-y-nmg-lumbosacra.jpg",
    intro:
      "Seminario 6 (Ángel Orozco). Intervencionismo ecoguiado en neuroeje lumbo-sacro y espacio subglúteo con EPI y neuromodulación en contexto clínico avanzado.",
    objectives: [
      "Aplicar intervencionismo ecoguiado en estructuras profundas lumbopélvicas.",
      "Seleccionar entre modulación neural y estímulo biológico según fase clínica.",
      "Integrar contexto fisiopatológico, implicación neural y carga mecánica."
    ],
    learnings: [
      "Abordaje lumbar: facetarias, ramos dorsales/ventrales, multífidos, L5-S1, psoas y ventanas discales.",
      "Complejo sacroilíaco: articulación, ligamentos, agujeros sacros y ramos dorsales sacros.",
      "Espacio subglúteo: ciático proximal, glúteos, pudendo conceptual y musculatura pelvitrocantérea."
    ],
    clinicalApplication:
      "Aplicación en dolor lumbar persistente, radiculopatía y síndrome glúteo profundo con estrategia integrada de tratamiento.",
    methodology:
      "Práctica ecoguiada avanzada por regiones con foco en seguridad anatómica, dosificación y razonamiento clínico."
  },
  "epi-y-nmg-cervical-y-torax": {
    ...baseDetail,
    image: "/modules/epi-y-nmg-cervical-y-torax.jpg",
    intro:
      "Seminario 5 (Ángel Orozco). Intervencionismo ecoguiado cérvico-torácico con EPI y neuromodulación aplicada, basado en fisiología tisular y neurofisiología segmentaria.",
    objectives: [
      "Comprender el cuándo y para qué de EPI en neuroeje cérvico-torácico.",
      "Aplicar neuromodulación percutánea como herramienta de regulación funcional.",
      "Vincular técnica, objetivo terapéutico y fase biológica del tejido."
    ],
    learnings: [
      "Fundamentos electroquímicos de EPI: indicación, contraindicaciones y dosimetría.",
      "Fundamentos de neuromodulación: excitabilidad neural, parámetros y selección del objetivo.",
      "Intervencionismo ecoguiado en estructuras cervicales y torácicas (plexos, ramos, intercostales, facetarias y musculatura profunda)."
    ],
    clinicalApplication:
      "Intervención precisa en clínica cérvico-torácica compleja, integrando modulación del dolor, tono y función dentro de un plan terapéutico global.",
    methodology:
      "Bloque fisiológico + bloque neurofisiológico + práctica ecoguiada completa sobre estructuras diana con razonamiento clínico."
  },
  "integracion-de-tecnologia-en-casos-clinicos": {
    ...baseDetail,
    image: "/modules/integracion-de-tecnologia-en-casos-clinicos.jpg",
    intro:
      "Seminario 7 (Alfonso Roldán y Ángel Orozco). Módulo integrador de tecnología electromédica y resolución clínica avanzada del neuroeje.",
    objectives: [
      "Dominar fundamentos físicos, biológicos y clínicos de tecnologías electromédicas clave.",
      "Elegir tecnología según estadio fisiopatológico del tejido y objetivo terapéutico.",
      "Integrar valoración, ejercicio, terapia manual, intervencionismo y tecnología en un único razonamiento clínico."
    ],
    learnings: [
      "EMTT, PEMF, ondas de choque radial/focal, radiofrecuencia y láser terapéutico: bases, indicaciones y dosimetría.",
      "Integración terapéutica por fases: inflamatoria, subaguda, degenerativa, sensibilización persistente y disfunción mecánica.",
      "Secuenciación clínica avanzada con casos en vivo y toma de decisiones en tiempo real."
    ],
    clinicalApplication:
      "Resolución de casos reales por parte del equipo docente, con integración completa de herramientas del posgrado para escenarios clínicos de alta complejidad.",
    methodology:
      "Bloque tecnológico (fundamentos), bloque de integración por estadio fisiopatológico y bloque final de casos clínicos en vivo."
  }
};

export const getModuleDetail = (slug: string) => moduleDetails[slug] ?? baseDetail;

export const moduleDetailSlugs = modules.map((module) => module.slug);
