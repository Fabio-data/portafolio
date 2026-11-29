// Todo el contenido del sitio vive aquí, en español e inglés.

export const langs = ["es", "en"] as const;
export type Lang = (typeof langs)[number];
type T = Record<Lang, string>;

export const site = {
  name: "Fabio Marulanda",
  fullName: "Fabio Andrés Marulanda",
  email: "fabioandres226481@gmail.com",
  github: "https://github.com/Fabio-data",
};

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
      es: "Bases de datos, APIs, archivos, aplicaciones o páginas web. Conecto la fuente y me encargo de que los datos lleguen a tiempo.",
      en: "Databases, APIs, files, apps or websites. I connect the source and make sure the data arrives on time.",
    },
  },
  {
    id: "transform",
    station: { es: "Transformación", en: "Transform" },
    title: { es: "Ordeno el desorden.", en: "I turn mess into order." },
    text: {
      es: "Procesos automáticos que limpian y unen los datos todos los días, sin que nadie tenga que hacerlo a mano.",
      en: "Automated jobs that clean and join the data every day, so nobody has to do it by hand.",
    },
  },
  {
    id: "validate",
    station: { es: "Validación", en: "Validate" },
    title: { es: "Si no cuadra, no pasa.", en: "If it doesn't add up, it doesn't pass." },
    text: {
      es: "Cada dato se revisa antes de seguir. Si algo no cuadra, se detiene ahí y salta una alerta, antes de llegar a un informe.",
      en: "Every record is checked before it moves on. If something doesn't add up, it stops there and raises an alert, before it reaches a report.",
    },
  },
  {
    id: "load",
    station: { es: "Carga", en: "Load" },
    title: { es: "Listo para usarse.", en: "Ready to use." },
    text: {
      es: "Todo queda ordenado y documentado en un solo lugar, listo para tableros y análisis.",
      en: "Everything ends up tidy and documented in one place, ready for dashboards and analysis.",
    },
  },
];

/* ---------- Perfil ---------- */

export const stack: { label: T; items: string[] }[] = [
  { label: { es: "Ingeniería de datos", en: "Data engineering" }, items: ["Python", "SQL", "Airflow", "ETL", "APIs", "Web scraping"] },
  { label: { es: "Plataformas", en: "Platforms" }, items: ["Google Cloud", "Microsoft Fabric", "SAP", "SharePoint"] },
  { label: { es: "Automatización", en: "Automation" }, items: ["n8n", "Power Automate", "Bots"] },
  { label: { es: "Análisis y BI", en: "Analytics & BI" }, items: ["Power BI", "Looker Studio", "Pandas", "scikit-learn", "LightGBM"] },
];

/* ---------- Experiencia ---------- */

export const experience: { period: T; role: T; company: string; points: Record<Lang, string[]> }[] = [
  {
    period: { es: "2026-07 — hoy", en: "2026-07 — now" },
    role: { es: "Analista de Datos y Automatizaciones", en: "Data & Automation Analyst" },
    company: "Conconcreto",
    points: {
      es: [
        "Desarrollo y mantengo, con el equipo de datos, más de 160 DAGs en Airflow sobre GCP y Microsoft Fabric que integran SAP, servidores externos, APIs y aplicaciones internas.",
        "Automaticé las conciliaciones contables.",
        "Construyo aplicaciones para las áreas internas y automatizaciones con Power Automate y n8n.",
      ],
      en: [
        "Build and maintain 160+ Airflow DAGs with the data team, on GCP and Microsoft Fabric, integrating SAP, external servers, APIs and internal applications.",
        "Automated the accounting reconciliations.",
        "Build applications for internal teams, plus automations with Power Automate and n8n.",
      ],
    },
  },
  {
    period: { es: "2026-02 — 2026-05", en: "2026-02 — 2026-05" },
    role: { es: "Analista de Datos y Big Data", en: "Data & Big Data Analyst" },
    company: "Sodexo",
    points: {
      es: [
        "Administré la plataforma de Power BI: más de 1.000 informes, su infraestructura y el gobierno de datos.",
        "Construí pipelines y dataflows en Microsoft Fabric para integrar fuentes corporativas (SharePoint) y alimentar los informes.",
        "Escribí la documentación técnica: diccionarios de datos y flujos analíticos.",
      ],
      en: [
        "Administered the Power BI platform: 1,000+ reports, their infrastructure and data governance.",
        "Built pipelines and dataflows in Microsoft Fabric to integrate corporate sources (SharePoint) and feed the reports.",
        "Wrote the technical documentation: data dictionaries and analytical flows.",
      ],
    },
  },
  {
    period: { es: "2023-05 — 2026-01", en: "2023-05 — 2026-01" },
    role: { es: "Analista de Datos", en: "Data Analyst" },
    company: "Saferite Solutions",
    points: {
      es: [
        "Hice web scraping de más de 300 páginas de proveedores y competencia, con extracción recurrente y manejo de errores.",
        "Construí pipelines de integración y bots que automatizaron los flujos de datos entre el CRM y otras plataformas (APIs, n8n).",
        "Desarrollé modelos de pronóstico de demanda y tableros en Power BI y Looker Studio.",
      ],
      en: [
        "Scraped 300+ supplier and competitor pages, with recurring extraction and error handling.",
        "Built integration pipelines and bots that automated data flows between the CRM and other platforms (APIs, n8n).",
        "Developed demand forecasting models and dashboards in Power BI and Looker Studio.",
      ],
    },
  },
  {
    period: { es: "2021-02 — 2023-01", en: "2021-02 — 2023-01" },
    role: { es: "Analista de Datos (prácticas)", en: "Data Analyst (internship)" },
    company: "Sievert S.A.S",
    points: {
      es: [
        "Gestioné y estructuré bases de datos para control de calidad radiológica.",
        "Creé reportes automatizados y tableros de indicadores operativos.",
        "Automaticé la consolidación y validación de datos.",
      ],
      en: [
        "Managed and structured databases for radiological quality control.",
        "Built automated reports and operational KPI dashboards.",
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

/* ---------- Cifra destacada de cada empresa (se muestra junto a su experiencia) ---------- */

export const metrics: Record<string, { value: number; suffix: string; label: T }> = {
  Conconcreto: { value: 160, suffix: "+", label: { es: "DAGs en Airflow, en equipo", en: "Airflow DAGs, team effort" } },
  Sodexo: { value: 1000, suffix: "+", label: { es: "informes de Power BI", en: "Power BI reports" } },
  "Saferite Solutions": { value: 300, suffix: "+", label: { es: "páginas scrapeadas", en: "pages scraped" } },
};

/* ---------- Caso: modelo de desistimiento ---------- */

export const caseModel = {
  path: { es: "/es/proyectos/modelo-desistimiento/", en: "/en/projects/credit-drop-off-model/" } as T,
  title: { es: "Modelo de desistimiento de crédito", en: "Credit drop-off model" } as T,
  summary: {
    es: "Predice qué clientes abandonarán su solicitud de crédito, para que el equipo comercial sepa a quién llamar antes de perderlo.",
    en: "Predicts which customers will abandon their credit application, so the sales team knows who to call before losing them.",
  } as T,
  headline: { value: "7/10", label: { es: "desistimientos detectados", en: "drop-offs caught" } as T },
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
      "Ingeniero de datos en Medellín: pipelines con Airflow, automatizaciones con n8n y Power Automate, y análisis con Power BI. Datos que fluyen.",
    skip: "Saltar al contenido",
    profileTitle: "Empecé leyendo datos. Ahora los muevo.",
    profile: [
      "Soy Fabio. Empecé analizando datos, así que sé qué necesita ver alguien cuando abre un tablero. Por eso cuido cómo llegan los datos hasta ahí.",
      "Construyo pipelines con Airflow en Google Cloud y Microsoft Fabric, además de aplicaciones internas y automatizaciones. También estudio Ingeniería en Ciencia de Datos.",
    ],
    photoAlt: "Fabio Marulanda, sentado en una mesa de madera al aire libre, con sombrero y gafas.",
    experienceTitle: "Dónde he trabajado.",
    caseCta: "Ver el caso completo",
    contactTitle: "¿Tienes datos que no fluyen?",
    contactLead: "Escríbeme y cuéntame qué necesitas.",
    copy: "Copiar correo",
    copied: "Copiado",
    caseBack: "Volver a proyectos",
    caseResult: "Resultado",
    caseCompare: "Contra los baselines",
    caseCompareNote: "Conjunto de test. Más alto es mejor.",
    caseModel: "Modelo",
    caseHow: "Cómo está hecho",
    caseHonest: "Lectura honesta",
    caseLimits: "Limitaciones",
    caseStack: "Stack",
  },
  en: {
    title: "Fabio Marulanda — Data engineer",
    description:
      "Data engineer in Medellín: Airflow pipelines, automation with n8n and Power Automate, and analytics with Power BI. Data that flows.",
    skip: "Skip to content",
    profileTitle: "I started out reading data. Now I move it.",
    profile: [
      "I'm Fabio. I started out analysing data, so I know what someone needs to see when they open a dashboard. That's why I care about how the data gets there.",
      "I build pipelines with Airflow on Google Cloud and Microsoft Fabric, plus internal applications and automations. I'm also studying Data Science Engineering.",
    ],
    photoAlt: "Fabio Marulanda sitting at an outdoor wooden table, wearing a hat and glasses.",
    experienceTitle: "Where I've worked.",
    caseCta: "Read the full case",
    contactTitle: "Got data that doesn't flow?",
    contactLead: "Write to me and tell me what you need.",
    copy: "Copy email",
    copied: "Copied",
    caseBack: "Back to projects",
    caseResult: "Result",
    caseCompare: "Against the baselines",
    caseCompareNote: "Test set. Higher is better.",
    caseModel: "Model",
    caseHow: "How it's built",
    caseHonest: "Honest reading",
    caseLimits: "Limitations",
    caseStack: "Stack",
  },
} as const;
