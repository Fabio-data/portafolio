// Todo el contenido del sitio vive aquí. Para añadir un proyecto, agrega una
// entrada a `projects` con sus textos en `es` y `en`.

export const langs = ["es", "en"] as const;
export type Lang = (typeof langs)[number];
export type Pillar = "ingenieria" | "automatizacion" | "analisis";

type T = Record<Lang, string>;

export const site = {
  name: "Fabio Marulanda",
  email: "fabioandres226481@gmail.com",
  github: "https://github.com/Fabio-data",
};

// slug: nombre del grupo en la URL de su página. color: tono de su palabra gigante. art: ilustración de su página.
export const pillars: Record<Pillar, { label: T; numeral: string; text: T; slug: T; color: string; art: string }> = {
  ingenieria: {
    numeral: "一",
    slug: { es: "ingenieria-de-datos", en: "data-engineering" },
    color: "#1f3a5f",
    art: "/img/kigo/dragon.webp",
    label: { es: "Ingeniería de datos", en: "Data engineering" },
    text: {
      es: "Pipelines ETL orquestados que llevan los datos desde sus fuentes (SAP, APIs, archivos) hasta un modelo limpio, validado y listo para usarse.",
      en: "Orchestrated ETL pipelines that move data from its sources (SAP, APIs, files) into a clean, validated model that is ready to use.",
    },
  },
  automatizacion: {
    numeral: "二",
    slug: { es: "automatizaciones", en: "automation" },
    color: "#7a2130",
    art: "/img/kigo/pulpo.webp",
    label: { es: "Automatizaciones", en: "Automation" },
    text: {
      es: "Flujos que eliminan trabajo manual: integraciones entre sistemas, bots y procesos con n8n y Power Automate.",
      en: "Workflows that remove manual work: system integrations, bots and processes built with n8n and Power Automate.",
    },
  },
  analisis: {
    numeral: "三",
    slug: { es: "analisis-y-bi", en: "analytics-bi" },
    color: "#24484a",
    art: "/img/kigo/koi.webp",
    label: { es: "Análisis y BI", en: "Analytics & BI" },
    text: {
      es: "Tableros y modelos sobre datos confiables, para que cada área decida con la misma versión de la verdad.",
      en: "Dashboards and models built on trusted data, so every team decides from the same version of the truth.",
    },
  },
};

/** Ruta de la página de un grupo en cada idioma. */
export const groupPath = (lang: Lang, group: Pillar) =>
  lang === "es" ? `/es/proyectos/${pillars[group].slug.es}/` : `/en/projects/${pillars[group].slug.en}/`;

export const projects: {
  pillar: Pillar;
  published: boolean;
  title: T;
  text: T;
  image: string;
  tags: string[];
  links: { label: T; href: string }[];
}[] = [
  {
    pillar: "analisis",
    published: true,
    title: { es: "Modelo de desistimiento de crédito", en: "Credit drop-off model" },
    text: {
      es: "Predice qué clientes abandonarán su solicitud de crédito. Detecta 7 de cada 10 con un modelo LightGBM calibrado, entrenamiento reproducible, pruebas y app desplegada.",
      en: "Predicts which customers will abandon their credit application. Catches 7 out of 10 with a calibrated LightGBM model, reproducible training, tests and a deployed app.",
    },
    image: "/img/proyecto-desistimiento.webp",
    tags: ["Python", "LightGBM", "Streamlit", "CI"],
    links: [
      { label: { es: "Código", en: "Code" }, href: "https://github.com/Fabio-data/Modelo-Desistimiento-de-clientes" },
      { label: { es: "App en vivo", en: "Live app" }, href: "https://modelo-desistimiento-de-clientes-gvdkeqyvdkx8gyfinsabmx.streamlit.app/" },
      { label: { es: "Informe", en: "Report" }, href: "https://fabio-data.github.io/Modelo-Desistimiento-de-clientes/" },
    ],
  },
  {
    pillar: "ingenieria",
    published: false,
    title: { es: "Pipeline de datos", en: "Data pipeline" },
    text: {
      es: "Proyecto de ingeniería de datos en desarrollo. Pronto estará publicado aquí con su código y documentación.",
      en: "Data engineering project in progress. It will be published here soon with its code and documentation.",
    },
    image: "/img/cascada.webp",
    tags: [],
    links: [],
  },
  {
    pillar: "automatizacion",
    published: false,
    title: { es: "Automatización de procesos", en: "Process automation" },
    text: {
      es: "Flujo de automatización en desarrollo. Pronto estará publicado aquí con su código y documentación.",
      en: "Automation workflow in progress. It will be published here soon with its code and documentation.",
    },
    image: "/img/paisaje-biombo.webp",
    tags: [],
    links: [],
  },
];

export const experience: { period: T; role: T; company: string; points: Record<Lang, string[]> }[] = [
  {
    period: { es: "Jul 2026 — Actualidad", en: "Jul 2026 — Present" },
    role: { es: "Analista de Datos y Automatizaciones", en: "Data & Automation Analyst" },
    company: "Conconcreto",
    points: {
      es: [
        "Pipelines y procesos ETL orquestados con Airflow sobre GCP y Microsoft Fabric, con datos de SAP.",
        "Desarrollo de aplicaciones empresariales para las áreas internas de la compañía.",
        "Automatización de procesos con Power Automate y n8n.",
      ],
      en: [
        "ETL pipelines orchestrated with Airflow on GCP and Microsoft Fabric, using SAP data.",
        "Development of business applications for the company's internal teams.",
        "Process automation with Power Automate and n8n.",
      ],
    },
  },
  {
    period: { es: "Feb 2026 — May 2026", en: "Feb 2026 — May 2026" },
    role: { es: "Analista de Datos y Big Data", en: "Data & Big Data Analyst" },
    company: "Sodexo",
    points: {
      es: [
        "Pipelines y dataflows en Microsoft Fabric para integrar fuentes corporativas (SharePoint) y alimentar informes de Power BI.",
        "Modelado y transformación de datos para el seguimiento de indicadores corporativos.",
        "Documentación técnica: diccionarios de datos y flujos analíticos.",
      ],
      en: [
        "Pipelines and dataflows in Microsoft Fabric integrating corporate sources (SharePoint) to feed Power BI reports.",
        "Data modelling and transformation for tracking corporate KPIs.",
        "Technical documentation: data dictionaries and analytical flows.",
      ],
    },
  },
  {
    period: { es: "May 2023 — Ene 2026", en: "May 2023 — Jan 2026" },
    role: { es: "Analista de Datos", en: "Data Analyst" },
    company: "Saferite Solutions",
    points: {
      es: [
        "Pipelines de integración y bots que automatizaron los flujos de datos entre el CRM y otras plataformas (APIs, n8n).",
        "Web scraping masivo de precios y datos de mercado, con manejo de errores y extracción recurrente.",
        "Modelos de pronóstico de demanda y tableros en Power BI y Looker Studio.",
      ],
      en: [
        "Integration pipelines and bots that automated data flows between the CRM and other platforms (APIs, n8n).",
        "Large-scale web scraping of prices and market data, with error handling and recurring extraction.",
        "Demand forecasting models and dashboards in Power BI and Looker Studio.",
      ],
    },
  },
  {
    period: { es: "Feb 2021 — Ene 2023", en: "Feb 2021 — Jan 2023" },
    role: { es: "Analista de Datos (Prácticas)", en: "Data Analyst (Internship)" },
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

export const stack: { label: T; items: string[] }[] = [
  { label: { es: "Ingeniería de datos", en: "Data engineering" }, items: ["Python", "SQL", "Airflow", "ETL", "APIs", "Web scraping"] },
  { label: { es: "Plataformas", en: "Platforms" }, items: ["Google Cloud", "Microsoft Fabric", "SAP", "SharePoint"] },
  { label: { es: "Automatización", en: "Automation" }, items: ["n8n", "Power Automate", "Bots"] },
  { label: { es: "Análisis y BI", en: "Analytics & BI" }, items: ["Power BI", "Looker Studio", "Pandas", "scikit-learn"] },
];

export const education: { title: T; place: string; when: T }[] = [
  {
    title: { es: "Ingeniería en Ciencia de Datos", en: "B.Eng. in Data Science" },
    place: "Politécnico Colombiano Jaime Isaza Cadavid",
    when: { es: "2025 — Actualidad", en: "2025 — Present" },
  },
  {
    title: { es: "IBM Data Science Professional Certificate", en: "IBM Data Science Professional Certificate" },
    place: "IBM",
    when: { es: "Certificación", en: "Certification" },
  },
  {
    title: { es: "Diplomado Introducción al Análisis de Datos", en: "Diploma: Introduction to Data Analysis" },
    place: "",
    when: { es: "Diplomado", en: "Diploma" },
  },
];

export const ui = {
  es: {
    title: "Fabio Marulanda — Ingeniero de Datos",
    description: "Ingeniero de datos en Medellín: pipelines ETL, automatizaciones y análisis de datos con Airflow, GCP, Microsoft Fabric, n8n y Power BI.",
    nav: { profile: "Perfil", focus: "Enfoque", projects: "Proyectos", experience: "Experiencia", contact: "Contacto" },
    eyebrow: "Ingeniero de Datos · Medellín, Colombia",
    heroA: "Datos que",
    heroB: "fluyen",
    lead: "Diseño pipelines, automatizo procesos y convierto datos dispersos en información confiable para decidir.",
    ctaProjects: "Ver proyectos",
    ctaContact: "Escríbeme",
    profileTitle: "Perfil",
    profile: [
      "Soy Fabio Andrés Marulanda, ingeniero de datos. Empecé en el análisis de datos, y por eso sé qué necesita el negocio de un tablero o de un modelo: esa pregunta guía cómo diseño cada pipeline.",
      "Hoy trabajo en Conconcreto construyendo pipelines con Airflow sobre GCP y Microsoft Fabric, aplicaciones internas y automatizaciones. En paralelo curso Ingeniería en Ciencia de Datos.",
    ],
    focusTitle: "Enfoque",
    focusSub: "Tres frentes, un mismo objetivo: que los datos lleguen limpios y a tiempo.",
    projectsTitle: "Proyectos",
    projectsSub: "Problemas reales con código abierto. La lista crece con cada proyecto que termino.",
    groupCta: "Ver proyectos",
    otherGroups: "Otros frentes",
    published: "Publicado",
    building: "En construcción",
    experienceTitle: "Experiencia",
    stackTitle: "Herramientas",
    educationTitle: "Formación",
    contactTitle: "Contacto",
    contactA: "¿Tienes datos que",
    contactB: "no fluyen",
    contactC: "?",
    contactLead: "Cuéntame el contexto y el resultado que buscas.",
    credits: "Ilustraciones: pinturas y grabados japoneses de los siglos XVI al XIX (Kano Motonobu, Kano Chōkichi, Matsumura Goshun, Kubo Shunman, Kushiro Unsen), dominio público, The Metropolitan Museum of Art. Dragón, pulpo, koi y árbol: Kigo Studio (kigo.studio).",
  },
  en: {
    title: "Fabio Marulanda — Data Engineer",
    description: "Data engineer based in Medellín: ETL pipelines, automation and data analytics with Airflow, GCP, Microsoft Fabric, n8n and Power BI.",
    nav: { profile: "Profile", focus: "Focus", projects: "Projects", experience: "Experience", contact: "Contact" },
    eyebrow: "Data Engineer · Medellín, Colombia",
    heroA: "Data that",
    heroB: "flows",
    lead: "I design pipelines, automate processes and turn scattered data into reliable information for decision-making.",
    ctaProjects: "See projects",
    ctaContact: "Get in touch",
    profileTitle: "Profile",
    profile: [
      "I'm Fabio Andrés Marulanda, a data engineer. I started out in data analysis, so I know what the business needs from a dashboard or a model: that question guides how I design every pipeline.",
      "Today I work at Conconcreto building pipelines with Airflow on GCP and Microsoft Fabric, internal applications and automations. Alongside that, I'm studying Data Science Engineering.",
    ],
    focusTitle: "Focus",
    focusSub: "Three fronts, one goal: data that arrives clean and on time.",
    projectsTitle: "Projects",
    projectsSub: "Real problems, open code. The list grows with every project I finish.",
    groupCta: "See projects",
    otherGroups: "Other areas",
    published: "Published",
    building: "In progress",
    experienceTitle: "Experience",
    stackTitle: "Tools",
    educationTitle: "Education",
    contactTitle: "Contact",
    contactA: "Got data that",
    contactB: "doesn't flow",
    contactC: "?",
    contactLead: "Tell me the context and the outcome you're after.",
    credits: "Illustrations: Japanese paintings and prints, 16th to 19th century (Kano Motonobu, Kano Chōkichi, Matsumura Goshun, Kubo Shunman, Kushiro Unsen), public domain, The Metropolitan Museum of Art. Dragon, octopus, koi and tree: Kigo Studio (kigo.studio).",
  },
} as const;
