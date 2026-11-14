// Todo el contenido del sitio vive aquí, en español e inglés.
// Concepto: el sitio es un pipeline. Cada sección es una tarea del DAG.

export const langs = ["es", "en"] as const;
export type Lang = (typeof langs)[number];
type T = Record<Lang, string>;

export const site = {
  name: "Fabio Marulanda",
  fullName: "Fabio Andrés Marulanda",
  email: "fabioandres226481@gmail.com",
  github: "https://github.com/Fabio-data",
  coords: "6.2442° N · 75.5812° W",
  timeZone: "America/Bogota",
};

/* ---------- Tareas del pipeline (= secciones y navegación) ---------- */

export type Stage = "extract" | "transform" | "validate" | "load" | "serve";

export const stages: { id: Stage; anchor: T; label: T }[] = [
  { id: "extract", anchor: { es: "inicio", en: "start" }, label: { es: "Inicio", en: "Start" } },
  { id: "transform", anchor: { es: "perfil", en: "profile" }, label: { es: "Perfil", en: "Profile" } },
  { id: "validate", anchor: { es: "trayectoria", en: "experience" }, label: { es: "Trayectoria", en: "Experience" } },
  { id: "load", anchor: { es: "resultados", en: "results" }, label: { es: "Resultados", en: "Results" } },
  { id: "serve", anchor: { es: "contacto", en: "contact" }, label: { es: "Contacto", en: "Contact" } },
];

export const anchorOf = (lang: Lang, id: Stage) => stages.find((s) => s.id === id)!.anchor[lang];

/* ---------- Momento firma: tres duplicados sucios → un registro ---------- */

export type FieldKey = "name" | "role" | "city" | "since";

export const recordFields: { key: FieldKey; label: T; rule: T }[] = [
  {
    key: "name",
    label: { es: "nombre", en: "name" },
    rule: { es: "trim · title_case · ordenar(nombre, apellido)", en: "trim · title_case · order(first, last)" },
  },
  {
    key: "role",
    label: { es: "rol", en: "role" },
    rule: { es: "coalesce · map(catálogo_roles)", en: "coalesce · map(role_catalog)" },
  },
  {
    key: "city",
    label: { es: "ciudad", en: "city" },
    rule: { es: "normalizar_tildes · iso_país", en: "normalize_accents · iso_country" },
  },
  {
    key: "since",
    label: { es: "desde", en: "since" },
    rule: { es: "parse_date · to_iso(YYYY-MM)", en: "parse_date · to_iso(YYYY-MM)" },
  },
];

export const golden: Record<Lang, Record<FieldKey, string>> = {
  es: { name: "Fabio Andrés Marulanda", role: "Ingeniero de datos", city: "Medellín, CO", since: "2021-02" },
  en: { name: "Fabio Andrés Marulanda", role: "Data engineer", city: "Medellín, CO", since: "2021-02" },
};

export const rawRows: { source: T; values: Record<Lang, Record<FieldKey, string>> }[] = [
  {
    source: { es: "export_crm.csv", en: "crm_export.csv" },
    values: {
      es: { name: '"  fabio marulanda"', role: "analista datos", city: "MEDELLIN", since: "2021/02" },
      en: { name: '"  fabio marulanda"', role: "data analyst", city: "MEDELLIN", since: "2021/02" },
    },
  },
  {
    source: { es: "hoja_vieja.xlsx", en: "old_sheet.xlsx" },
    values: {
      es: { name: "FABIO A. MARULANDA", role: "NULL", city: "medellín, co ", since: "feb-21" },
      en: { name: "FABIO A. MARULANDA", role: "NULL", city: "medellín, co ", since: "feb-21" },
    },
  },
  {
    source: { es: "api/v1/personas", en: "api/v1/people" },
    values: {
      es: { name: "Marulanda, Fabio Andrés", role: "ing. datos / automatiz.", city: "Medellin-ANT", since: "01-02-2021" },
      en: { name: "Marulanda, Fabio Andrés", role: "data eng. / automat.", city: "Medellin-ANT", since: "01-02-2021" },
    },
  },
];

/* ---------- Navegación del sitio (secciones de la home) ---------- */

export const sections: Record<Lang, { ids: string[]; labels: string[]; navLabel: string; langLabel: string; power: string }> = {
  es: {
    ids: ["planta", "perfil", "experiencia", "proyectos", "contacto"],
    labels: ["Qué hago", "Perfil", "Experiencia", "Proyectos", "Contacto"],
    navLabel: "Secciones",
    langLabel: "Idioma",
    power: "planta",
  },
  en: {
    ids: ["plant", "profile", "experience", "projects", "contact"],
    labels: ["What I do", "Profile", "Experience", "Projects", "Contact"],
    navLabel: "Sections",
    langLabel: "Language",
    power: "plant",
  },
};

/* ---------- Recorrido por la refinería (genérico a propósito: cualquier fuente) ---------- */

export const tour: { id: "extract" | "transform" | "validate" | "load"; station: T; title: T; text: T }[] = [
  {
    id: "extract",
    station: { es: "Extracción", en: "Extract" },
    title: { es: "Lo saco de donde esté.", en: "Wherever it lives, I get it." },
    text: {
      es: "Bases de datos, APIs, archivos, aplicaciones, la nube o la web. Conecto cualquier fuente y hago que sus datos lleguen a tiempo.",
      en: "Databases, APIs, files, apps, the cloud or the web. I connect any source and get its data in on time.",
    },
  },
  {
    id: "transform",
    station: { es: "Transformación", en: "Transform" },
    title: { es: "Ordeno el desorden.", en: "I turn mess into order." },
    text: {
      es: "Pipelines orquestados que limpian, unifican y modelan los datos todos los días, sin trabajo manual.",
      en: "Orchestrated pipelines that clean, unify and model data every day, with no manual work.",
    },
  },
  {
    id: "validate",
    station: { es: "Validación", en: "Validate" },
    title: { es: "Si no cuadra, no pasa.", en: "If it doesn't add up, it doesn't pass." },
    text: {
      es: "Reglas de calidad, conciliaciones y alertas: cada dato se revisa antes de seguir su camino.",
      en: "Quality rules, reconciliations and alerts: every record is checked before it moves on.",
    },
  },
  {
    id: "load",
    station: { es: "Carga", en: "Load" },
    title: { es: "Listo para usarse.", en: "Ready to use." },
    text: {
      es: "Modelos y almacenes de datos ordenados, documentados y con gobierno, listos para tableros y análisis.",
      en: "Tidy, documented, governed data models and warehouses, ready for dashboards and analysis.",
    },
  },
];

/* ---------- transform: perfil ---------- */

export const fronts: { label: T; text: T }[] = [
  {
    label: { es: "Ingeniería de datos", en: "Data engineering" },
    text: {
      es: "Pipelines ETL orquestados que llevan los datos desde sus fuentes (SAP, APIs, archivos) hasta un modelo limpio, validado y listo para usarse.",
      en: "Orchestrated ETL pipelines that move data from its sources (SAP, APIs, files) into a clean, validated model that is ready to use.",
    },
  },
  {
    label: { es: "Automatizaciones", en: "Automation" },
    text: {
      es: "Flujos que eliminan trabajo manual: integraciones entre sistemas, bots y procesos con n8n y Power Automate.",
      en: "Workflows that remove manual work: system integrations, bots and processes built with n8n and Power Automate.",
    },
  },
  {
    label: { es: "Análisis y BI", en: "Analytics & BI" },
    text: {
      es: "Tableros y modelos sobre datos confiables, para que cada área decida con la misma versión de la verdad.",
      en: "Dashboards and models built on trusted data, so every team decides from the same version of the truth.",
    },
  },
];

export const stack: { label: T; items: string[] }[] = [
  { label: { es: "Ingeniería de datos", en: "Data engineering" }, items: ["Python", "SQL", "Airflow", "ETL", "APIs", "Web scraping"] },
  { label: { es: "Plataformas", en: "Platforms" }, items: ["Google Cloud", "Microsoft Fabric", "SAP", "SharePoint"] },
  { label: { es: "Automatización", en: "Automation" }, items: ["n8n", "Power Automate", "Bots"] },
  { label: { es: "Análisis y BI", en: "Analytics & BI" }, items: ["Power BI", "Looker Studio", "Pandas", "scikit-learn", "LightGBM"] },
];

/* ---------- validate: trayectoria ---------- */

export const experience: { period: T; role: T; company: string; points: Record<Lang, string[]> }[] = [
  {
    period: { es: "2026-07 — hoy", en: "2026-07 — now" },
    role: { es: "Analista de Datos y Automatizaciones", en: "Data & Automation Analyst" },
    company: "Conconcreto",
    points: {
      es: [
        "Más de 160 DAGs en Airflow sobre GCP y Microsoft Fabric que integran SAP, servidores externos, APIs y aplicaciones internas.",
        "Automatización de las conciliaciones contables.",
        "Aplicaciones empresariales para las áreas internas y automatizaciones con Power Automate y n8n.",
      ],
      en: [
        "160+ Airflow DAGs on GCP and Microsoft Fabric integrating SAP, external servers, APIs and internal applications.",
        "Automated the accounting reconciliations.",
        "Business applications for internal teams, plus automations with Power Automate and n8n.",
      ],
    },
  },
  {
    period: { es: "2026-02 — 2026-05", en: "2026-02 — 2026-05" },
    role: { es: "Analista de Datos y Big Data", en: "Data & Big Data Analyst" },
    company: "Sodexo",
    points: {
      es: [
        "Administración del área de datos: más de 1.000 informes de Power BI, su infraestructura y el gobierno de datos.",
        "Pipelines y dataflows en Microsoft Fabric para integrar fuentes corporativas (SharePoint) y alimentar los informes.",
        "Documentación técnica: diccionarios de datos y flujos analíticos.",
      ],
      en: [
        "Ran the data area: 1,000+ Power BI reports, their infrastructure and data governance.",
        "Pipelines and dataflows in Microsoft Fabric integrating corporate sources (SharePoint) to feed the reports.",
        "Technical documentation: data dictionaries and analytical flows.",
      ],
    },
  },
  {
    period: { es: "2023-05 — 2026-01", en: "2023-05 — 2026-01" },
    role: { es: "Analista de Datos", en: "Data Analyst" },
    company: "Saferite Solutions",
    points: {
      es: [
        "Web scraping de más de 300 páginas de proveedores y competencia, con extracción recurrente y manejo de errores.",
        "Pipelines de integración y bots que automatizaron los flujos de datos entre el CRM y otras plataformas (APIs, n8n).",
        "Modelos de pronóstico de demanda y tableros en Power BI y Looker Studio.",
      ],
      en: [
        "Web scraping of 300+ supplier and competitor pages, with recurring extraction and error handling.",
        "Integration pipelines and bots that automated data flows between the CRM and other platforms (APIs, n8n).",
        "Demand forecasting models and dashboards in Power BI and Looker Studio.",
      ],
    },
  },
  {
    period: { es: "2021-02 — 2023-01", en: "2021-02 — 2023-01" },
    role: { es: "Analista de Datos (prácticas)", en: "Data Analyst (internship)" },
    company: "Sievert S.A.S",
    points: {
      es: [
        "Gestión y estructuración de bases de datos para control de calidad radiológica.",
        "Reportes automatizados y tableros de indicadores operativos.",
        "Automatización de la consolidación y validación de datos.",
      ],
      en: [
        "Managed and structured databases for radiological quality control.",
        "Automated reports and operational KPI dashboards.",
        "Automated data consolidation and validation.",
      ],
    },
  },
];

export const education: { title: T; place: string; when: T }[] = [
  {
    title: { es: "Ingeniería en Ciencia de Datos", en: "B.Eng. in Data Science" },
    place: "Politécnico Colombiano Jaime Isaza Cadavid",
    when: { es: "2025 — hoy", en: "2025 — now" },
  },
  {
    title: { es: "IBM Data Science Professional Certificate", en: "IBM Data Science Professional Certificate" },
    place: "IBM",
    when: { es: "Certificación", en: "Certification" },
  },
  {
    title: { es: "Diplomado en Introducción al Análisis de Datos", en: "Diploma in Introduction to Data Analysis" },
    place: "",
    when: { es: "Diplomado", en: "Diploma" },
  },
];

/* ---------- load: resultados ---------- */

export const results: { value: number; suffix: string; label: T; text: T; where: string }[] = [
  {
    value: 160,
    suffix: "+",
    label: { es: "DAGs en Airflow", en: "Airflow DAGs" },
    text: {
      es: "Integran SAP, servidores externos, APIs y aplicaciones internas. Entre ellos, la conciliación contable automatizada.",
      en: "They integrate SAP, external servers, APIs and internal apps, including the automated accounting reconciliation.",
    },
    where: "Conconcreto",
  },
  {
    value: 1000,
    suffix: "+",
    label: { es: "informes de Power BI", en: "Power BI reports" },
    text: {
      es: "Administrados como responsable del área de datos, junto con su infraestructura y el gobierno de datos.",
      en: "Managed as head of the data area, together with their infrastructure and data governance.",
    },
    where: "Sodexo",
  },
  {
    value: 300,
    suffix: "+",
    label: { es: "páginas scrapeadas", en: "pages scraped" },
    text: {
      es: "De proveedores y competencia, con extracción recurrente y manejo de errores.",
      en: "Supplier and competitor pages, with recurring extraction and error handling.",
    },
    where: "Saferite Solutions",
  },
  {
    value: 7,
    suffix: "/10",
    label: { es: "desistimientos detectados", en: "drop-offs caught" },
    text: {
      es: "Modelo LightGBM calibrado, de código abierto, con pruebas y app desplegada.",
      en: "Calibrated, open-source LightGBM model with tests and a deployed app.",
    },
    where: "GitHub",
  },
];

/* ---------- Caso: modelo de desistimiento ---------- */

export const caseModel = {
  path: { es: "/es/proyectos/modelo-desistimiento/", en: "/en/projects/credit-drop-off-model/" } as T,
  title: { es: "Modelo de desistimiento de crédito", en: "Credit drop-off model" } as T,
  summary: {
    es: "Predice qué clientes abandonarán su solicitud de crédito, para que el equipo comercial sepa a quién llamar antes de perderlo.",
    en: "Predicts which customers will abandon their credit application, so the sales team knows who to call before losing them.",
  } as T,
  result: {
    es: "Con un umbral de 0,30 detecta 7 de cada 10 clientes que desisten (recall 0,72), con una precisión de 0,49: de cada dos alertas, una es real.",
    en: "At a 0.30 threshold it catches 7 out of 10 customers who drop off (recall 0.72), with 0.49 precision: one in every two alerts is real.",
  } as T,
  facts: [
    { k: { es: "solicitudes", en: "applications" } as T, v: { es: "33.668", en: "33,668" } as T },
    { k: { es: "desisten", en: "drop off" } as T, v: { es: "36 %", en: "36%" } as T },
    { k: { es: "umbral", en: "threshold" } as T, v: { es: "0,30", en: "0.30" } as T },
    { k: { es: "recall", en: "recall" } as T, v: { es: "0,72", en: "0.72" } as T },
  ],
  // Conjunto de test. Fuente: metrics.json del repositorio.
  models: [
    { name: { es: "Dummy (clase mayoritaria)", en: "Dummy (majority class)" } as T, roc: 0.5, pr: 0.36, f1: 0 },
    { name: { es: "Regresión logística", en: "Logistic regression" } as T, roc: 0.63, pr: 0.48, f1: 0.52 },
    { name: { es: "LightGBM sin calibrar", en: "LightGBM, uncalibrated" } as T, roc: 0.72, pr: 0.62, f1: 0.57 },
    { name: { es: "LightGBM calibrado", en: "LightGBM, calibrated" } as T, roc: 0.72, pr: 0.62, f1: 0.58, best: true },
  ],
  steps: [
    {
      id: "prepare",
      title: { es: "Preparación", en: "Preparation" } as T,
      text: {
        es: "Solo solicitudes con estado final; fuera identificadores y género; edades imposibles anuladas; cuatro variables de negocio (capacidad de pago, endeudamiento, solicitud/ingreso, estrés financiero). La app usa la misma función: entrenamiento y predicción no pueden divergir.",
        en: "Only applications with a final status; identifiers and gender dropped; impossible ages nulled; four business features (repayment capacity, debt load, request/income, financial stress). The app uses the same function, so training and prediction cannot drift apart.",
      } as T,
    },
    {
      id: "train",
      title: { es: "Modelado", en: "Modelling" } as T,
      text: {
        es: "Pipeline con imputación y One-Hot, LightGBM con scale_pos_weight para el desbalance y RandomizedSearchCV optimizando PR-AUC.",
        en: "Pipeline with imputation and one-hot encoding, LightGBM with scale_pos_weight for the imbalance, and RandomizedSearchCV optimising PR-AUC.",
      } as T,
    },
    {
      id: "calibrate",
      title: { es: "Calibración y umbral", en: "Calibration & threshold" } as T,
      text: {
        es: "Calibración isotónica con validación cruzada sobre train; umbral elegido por F1 en validación y evaluado una sola vez en test. Cada decisión usa datos que el paso anterior no vio.",
        en: "Isotonic calibration with cross-validation on train; threshold picked by F1 on validation and evaluated once on test. Every decision uses data the previous step never saw.",
      } as T,
    },
    {
      id: "explain",
      title: { es: "Interpretabilidad", en: "Interpretability" } as T,
      text: {
        es: "Importancia de variables y SHAP, publicados en el informe de Quarto.",
        en: "Feature importance and SHAP, published in the Quarto report.",
      } as T,
    },
  ],
  honest: {
    es: "La capacidad discriminativa es moderada (ROC-AUC 0,72) y el dataset limita el techo. El valor frente a los baselines es claro (PR-AUC de 0,48 a 0,62) y las probabilidades están calibradas, así que el porcentaje que muestra la app se puede leer como tal. Es un punto de partida sólido y reproducible, no un modelo de producción.",
    en: "Discriminative power is moderate (ROC-AUC 0.72) and the dataset caps the ceiling. The gain over the baselines is clear (PR-AUC from 0.48 to 0.62) and probabilities are calibrated, so the percentage the app shows can be read as one. A solid, reproducible starting point, not a production model.",
  } as T,
  limits: {
    es: [
      "Datos ficticios creados con fines educativos: los resultados no se trasladan a una cartera real.",
      "Validación con partición aleatoria, no temporal; en producción habría que validar con solicitudes posteriores.",
    ],
    en: [
      "Fictional data created for teaching: results do not transfer to a real loan book.",
      "Random rather than temporal split; in production it should be validated on later applications.",
    ],
  } as Record<Lang, string[]>,
  stack: ["Python", "LightGBM", "scikit-learn", "Streamlit", "Quarto", "pytest", "GitHub Actions"],
  links: [
    { label: { es: "Código", en: "Code" } as T, href: "https://github.com/Fabio-data/Modelo-Desistimiento-de-clientes" },
    { label: { es: "App en vivo", en: "Live app" } as T, href: "https://modelo-desistimiento-de-clientes-gvdkeqyvdkx8gyfinsabmx.streamlit.app/" },
    { label: { es: "Informe", en: "Report" } as T, href: "https://fabio-data.github.io/Modelo-Desistimiento-de-clientes/" },
  ],
};

/* ---------- Textos de interfaz ---------- */

export const ui = {
  es: {
    title: "Fabio Marulanda — Ingeniero de datos",
    description:
      "Ingeniero de datos en Medellín: más de 160 DAGs en Airflow, automatizaciones con n8n y Power Automate, y análisis con Power BI. Datos que fluyen.",
    skip: "Saltar al contenido",
    navLabel: "Etapas del sitio",
    langLabel: "Idioma",
    run: "ejecución",
    runOk: "ejecución completa",
    eyebrow: "Fabio Andrés Marulanda · Ingeniero de datos · Medellín",
    heroTitle: "Datos que fluyen.",
    lead: "Diseño pipelines, automatizo procesos y convierto datos dispersos en información confiable para decidir.",
    ctaResults: "Ver resultados",
    ctaContact: "Escríbeme",
    query: "SELECT * FROM personas WHERE nombre ILIKE '%marulanda%';",
    rows: "filas",
    row: "fila",
    errors: "errores",
    source: "origen",
    goldenLabel: "registro limpio",
    hint: "Haz scroll para ejecutar transform",
    dedupe: "deduplicar",
    profileTitle: "Empecé leyendo datos. Ahora los muevo.",
    profile: [
      "Soy Fabio Andrés Marulanda, ingeniero de datos. Empecé en el análisis de datos, y por eso sé qué necesita el negocio de un tablero o de un modelo: esa pregunta guía cómo diseño cada pipeline.",
      "Hoy trabajo en Conconcreto construyendo pipelines con Airflow sobre GCP y Microsoft Fabric, aplicaciones internas y automatizaciones. En paralelo curso Ingeniería en Ciencia de Datos.",
    ],
    photoAlt: "Fabio Marulanda, sentado en una mesa de madera al aire libre, con sombrero y gafas.",
    frontsTitle: "Tres frentes, un objetivo",
    stackTitle: "Herramientas",
    experienceTitle: "De las prácticas a 160 DAGs.",
    validated: "validado",
    validating: "validando",
    prAuc: "PR-AUC en test",
    educationTitle: "Formación",
    resultsTitle: "Hechos, no adjetivos.",
    resultsSub: "Cifras aproximadas de trabajo real. Sin nombres de sistemas internos.",
    caseCta: "Ver el caso completo",
    contactTitle: "¿Tienes datos que no fluyen?",
    contactLead: "Cuéntame el contexto y el resultado que buscas.",
    copy: "Copiar correo",
    copied: "Copiado",
    localTime: "hora en Medellín",
    footer: "Hecho a mano con Astro y GSAP. Tipografías Instrument Sans y Martian Mono (OFL).",
    build: "build",
    caseBack: "Volver a resultados",
    caseResult: "Resultado",
    caseCompare: "Contra los baselines",
    caseCompareNote: "Conjunto de test. Más alto es mejor.",
    caseModel: "Modelo",
    caseHow: "Cómo está hecho",
    caseHonest: "Lectura honesta",
    caseLimits: "Limitaciones",
    caseStack: "Stack",
    caseLinks: "Enlaces",
  },
  en: {
    title: "Fabio Marulanda — Data engineer",
    description:
      "Data engineer in Medellín: 160+ Airflow DAGs, automation with n8n and Power Automate, and analytics with Power BI. Data that flows.",
    skip: "Skip to content",
    navLabel: "Site stages",
    langLabel: "Language",
    run: "run",
    runOk: "run complete",
    eyebrow: "Fabio Andrés Marulanda · Data engineer · Medellín",
    heroTitle: "Data that flows.",
    lead: "I design pipelines, automate processes and turn scattered data into reliable information for decision-making.",
    ctaResults: "See results",
    ctaContact: "Get in touch",
    query: "SELECT * FROM people WHERE name ILIKE '%marulanda%';",
    rows: "rows",
    row: "row",
    errors: "errors",
    source: "source",
    goldenLabel: "clean record",
    hint: "Scroll to run transform",
    dedupe: "dedupe",
    profileTitle: "I started out reading data. Now I move it.",
    profile: [
      "I'm Fabio Andrés Marulanda, a data engineer. I started out in data analysis, so I know what the business needs from a dashboard or a model: that question guides how I design every pipeline.",
      "Today I work at Conconcreto building pipelines with Airflow on GCP and Microsoft Fabric, internal applications and automations. Alongside that, I'm studying Data Science Engineering.",
    ],
    photoAlt: "Fabio Marulanda sitting at an outdoor wooden table, wearing a hat and glasses.",
    frontsTitle: "Three fronts, one goal",
    stackTitle: "Tools",
    experienceTitle: "From internship to 160 DAGs.",
    validated: "validated",
    validating: "validating",
    prAuc: "Test PR-AUC",
    educationTitle: "Education",
    resultsTitle: "Facts, not adjectives.",
    resultsSub: "Approximate figures from real work. No internal system names.",
    caseCta: "Read the full case",
    contactTitle: "Got data that doesn't flow?",
    contactLead: "Tell me the context and the outcome you're after.",
    copy: "Copy email",
    copied: "Copied",
    localTime: "time in Medellín",
    footer: "Handmade with Astro and GSAP. Typefaces: Instrument Sans and Martian Mono (OFL).",
    build: "build",
    caseBack: "Back to results",
    caseResult: "Result",
    caseCompare: "Against the baselines",
    caseCompareNote: "Test set. Higher is better.",
    caseModel: "Model",
    caseHow: "How it's built",
    caseHonest: "Honest reading",
    caseLimits: "Limitations",
    caseStack: "Stack",
    caseLinks: "Links",
  },
} as const;
