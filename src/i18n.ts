// Todo el contenido del sitio vive aquí, en español e inglés.
import appShot from "./assets/proyecto-app.png";
import obsShot from "./assets/proyecto-observatorio.png";
import obsFranjas from "./assets/observatorio-franjas.png";
import homShot from "./assets/proyecto-homicidios.png";
import homMatriz from "./assets/homicidios-matriz.png";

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
  { label: { es: "Ingeniería de datos", en: "Data engineering" }, items: ["Python", "SQL", "Airflow", "dbt", "DuckDB", "ETL", "APIs", "Web scraping"] },
  { label: { es: "Plataformas", en: "Platforms" }, items: ["Google Cloud", "Microsoft Fabric", "GitHub Actions", "SAP", "SharePoint"] },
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
    title: { es: "Análisis y Desarrollo de Software", en: "Software Analysis and Development" },
    place: "SENA",
    when: { es: "", en: "" },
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
  kind: { es: "Proyecto · ciencia de datos", en: "Project · data science" } as T,
  shot: appShot,
  shotAlt: {
    es: "La app en Streamlit: formulario con los datos del cliente y un resultado de 21,7 % de probabilidad de desistir, riesgo bajo.",
    en: "The Streamlit app: a customer data form and a result of 21.7% drop-off probability, low risk.",
  } as T,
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

/* ---------- Caso: observatorio de datos abiertos ---------- */

const observatorio = "https://fabio-data.github.io/observatorio-datos-abiertos/";

// Cifras de la primera foto (15 de diciembre de 2026); el informe en vivo las renueva cada día.
export const caseObservatorio = {
  path: { es: "/es/proyectos/observatorio-datos-abiertos/", en: "/en/projects/open-data-observatory/" } as T,
  title: { es: "Observatorio de datos abiertos", en: "Open data observatory" } as T,
  kind: { es: "Proyecto · ingeniería de datos", en: "Project · data engineering" } as T,
  shot: obsShot,
  shotAlt: {
    es: "El informe del observatorio: la pregunta «¿Se actualizan los datos abiertos de Colombia?», la respuesta 80,2 % y una cuadrícula de 8.493 cuadros, casi toda en ámbar.",
    en: "The observatory report: the question “Are Colombia's open data kept up to date?”, the answer 80.2% and a grid of 8,493 squares, mostly amber.",
  } as T,
  summary: {
    es: "Revisa cada día el catálogo completo de datos.gov.co y cuenta cuántos conjuntos llevan más tiempo sin actualizarse del que promete su propia ficha.",
    en: "Every day it checks the full datos.gov.co catalogue and counts how many datasets have gone longer without an update than their own listing promises.",
  } as T,
  headline: { value: "8/10", label: { es: "conjuntos públicos atrasados", en: "public datasets overdue" } as T },
  result: {
    es: "6.815 de 8.493 conjuntos van atrasados. El que más visitas tiene, casos de COVID-19, promete actualizarse a diario y lleva 1.062 días quieto.",
    en: "6,815 of 8,493 datasets are overdue. The one with the most views, COVID-19 cases, promises daily updates and has sat still for 1,062 days.",
  } as T,
  facts: [
    { k: { es: "conjuntos", en: "datasets" } as T, v: { es: "8.493", en: "8,493" } as T },
    { k: { es: "atrasados", en: "overdue" } as T, v: { es: "80,2 %", en: "80.2%" } as T },
    { k: { es: "más del triple de su plazo", en: "over 3× their deadline" } as T, v: { es: "3.781", en: "3,781" } as T },
    { k: { es: "fotos", en: "snapshots" } as T, v: { es: "1 al día", en: "1 a day" } as T },
  ],
  figure: {
    src: obsFranjas,
    title: { es: "Lo que prometen contra lo que pasa", en: "What they promise vs. what happens" } as T,
    alt: {
      es: "Puntos por frecuencia prometida, de Diaria a Anual, sobre una escala de días logarítmica. En las filas Mensual, Trimestral, Semestral y Anual casi todos los puntos, en ámbar, quedan a la derecha de la línea del plazo.",
      en: "Dots by promised frequency, from daily to annual, on a logarithmic day scale. In the monthly, quarterly, half-yearly and annual rows almost every dot, in amber, sits right of the deadline line.",
    } as T,
    caption: {
      es: "Cada punto es un conjunto, según los días que lleva sin cambios; la línea de cada fila es el plazo que permite su frecuencia. En el informe en vivo se puede buscar cualquier conjunto o entidad.",
      en: "Each dot is a dataset, placed by days without changes; the line in each row is the deadline its frequency allows. The live report, in Spanish, lets you search any dataset or publisher.",
    } as T,
  },
  steps: [
    {
      id: "ingest",
      title: { es: "Ingesta", en: "Ingestion" } as T,
      text: {
        es: "Una sola llamada a la API de Socrata trae el catálogo completo. La foto del día se guarda en Parquet dentro del repositorio antes de correr nada más: si algo falla después, el día no se pierde.",
        en: "A single call to the Socrata API pulls the whole catalogue. The day's snapshot is saved as Parquet in the repository before anything else runs: if a later step fails, the day isn't lost.",
      } as T,
    },
    {
      id: "model",
      title: { es: "Modelos", en: "Models" } as T,
      text: {
        es: "dbt sobre DuckDB: las fotos pasan por staging, el plazo de cada frecuencia vive en un seed y estado_conjuntos decide quién está al día. Las pruebas de dbt corren en cada push.",
        en: "dbt on DuckDB: snapshots go through staging, each frequency's deadline lives in a seed and estado_conjuntos decides who is up to date. dbt tests run on every push.",
      } as T,
    },
    {
      id: "history",
      title: { es: "Historial", en: "History" } as T,
      text: {
        es: "Cada foto se compara con la anterior: cambios_columnas registra qué conjuntos agregaron o quitaron columnas, un cambio que rompe en silencio los análisis de quien los usa.",
        en: "Each snapshot is compared with the previous one: cambios_columnas records which datasets added or dropped columns, a change that silently breaks the analyses of anyone using them.",
      } as T,
    },
    {
      id: "publish",
      title: { es: "Publicación", en: "Publishing" } as T,
      text: {
        es: "pagina.py arma un informe estático con una cuadrícula de todos los conjuntos, un gráfico por frecuencia y un buscador. GitHub Actions lo corre una vez al día y lo publica en GitHub Pages.",
        en: "pagina.py builds a static report with a grid of every dataset, a chart per frequency and a search box. GitHub Actions runs it once a day and publishes it to GitHub Pages.",
      } as T,
    },
  ],
  honest: {
    es: "Mido lo que dice la ficha, no los datos: si una entidad sube datos nuevos sin que cambie la fecha de actualización, cuenta como atrasada, y al revés. Atrasado tampoco quiere decir roto: muchos conjuntos se dejaron de publicar y nadie cambió la ficha. Pero quien llega a buscarlos no tiene cómo saberlo, y eso es lo que el informe deja a la vista.",
    en: "I measure what the listing says, not the data: if a publisher uploads new rows without the update date changing, it counts as overdue, and vice versa. Overdue doesn't mean broken either: many datasets were discontinued and nobody updated the listing. But whoever comes looking for them has no way of knowing, and that is what the report brings into view.",
  } as T,
  limits: {
    es: [
      "El margen de cada frecuencia (2 días para «Diaria», 380 para «Anual») es una decisión mía, documentada en el seed; con otros márgenes cambian las cifras.",
      "El historial empieza el 15 de diciembre de 2026: los cambios de columnas se detectan desde la segunda foto.",
      "Las cifras de esta página son de esa primera foto; el informe en vivo se actualiza cada día.",
    ],
    en: [
      "Each frequency's margin (2 days for “Daily”, 380 for “Annual”) is my own call, documented in the seed; other margins would change the figures.",
      "History starts on 15 December 2026: column changes are detected from the second snapshot onwards.",
      "The figures on this page come from that first snapshot; the live report updates every day.",
    ],
  } as Record<Lang, string[]>,
  stack: ["Python", "DuckDB", "dbt", "Parquet", "Socrata API", "GitHub Actions", "GitHub Pages"],
  links: [
    { label: { es: "Informe en vivo", en: "Live report" } as T, href: observatorio },
    { label: { es: "Código", en: "Code" } as T, href: "https://github.com/Fabio-data/observatorio-datos-abiertos" },
    { label: { es: "Datos en CSV", en: "CSV data" } as T, href: `${observatorio}estado.csv` },
  ],
};

/* ---------- Caso: un homicidio, tres cifras ---------- */

const homicidios = "https://fabio-data.github.io/un-homicidio-tres-cifras/";

// Cifras de las publicaciones disponibles en diciembre de 2026; la página en vivo se revisa cada mes.
export const caseHomicidios = {
  path: { es: "/es/proyectos/un-homicidio-tres-cifras/", en: "/en/projects/one-homicide-three-counts/" } as T,
  title: { es: "Un homicidio, tres cifras", en: "One homicide, three counts" } as T,
  kind: { es: "Proyecto · ingeniería de datos", en: "Project · data engineering" } as T,
  shot: homShot,
  shotAlt: {
    es: "La portada de la página: el título «Un homicidio, tres cifras» y los homicidios de 2024 según MinDefensa (13.497), Medicina Legal (14.021) y la Fiscalía (13.296).",
    en: "The top of the page, in Spanish: the title “Un homicidio, tres cifras” and the 2024 homicides according to the Ministry of Defence (13,497), the forensic institute (14,021) and the prosecutor's office (13,296).",
  } as T,
  summary: {
    es: "Tres entidades públicas cuentan los homicidios de Colombia y no coinciden. Este pipeline las concilia y muestra en qué años y departamentos no cuadran.",
    en: "Three public bodies count Colombia's homicides and they don't agree. This pipeline reconciles them and shows the years and departments where they don't match.",
  } as T,
  headline: { value: "725", label: { es: "víctimas de diferencia en 2024", en: "victims apart in 2024" } as T },
  result: {
    es: "En 2022, Medicina Legal pasó de ser la fuente que menos homicidios contaba a ser la que más. No encontré un documento público que lo explique.",
    en: "In 2022 the forensic institute went from counting the fewest homicides to counting the most. I found no public document explaining why.",
  } as T,
  facts: [
    { k: { es: "MinDefensa, 2024", en: "Ministry of Defence, 2024" } as T, v: { es: "13.497", en: "13,497" } as T },
    { k: { es: "Medicina Legal, 2024", en: "Forensic institute, 2024" } as T, v: { es: "14.021", en: "14,021" } as T },
    { k: { es: "Fiscalía, 2024", en: "Prosecutor's office, 2024" } as T, v: { es: "13.296", en: "13,296" } as T },
    { k: { es: "corrida", en: "schedule" } as T, v: { es: "mensual", en: "monthly" } as T },
  ],
  figure: {
    src: homMatriz,
    title: { es: "Dónde no cuadran", en: "Where they don't match" } as T,
    alt: {
      es: "Tabla de departamentos por año, de 2015 a 2024, con la diferencia entre MinDefensa y Medicina Legal. Predomina el ámbar hasta 2021 en Antioquia, Cauca, Chocó y Córdoba; desde 2022 aparecen más casillas azules.",
      en: "Table of departments by year, 2015 to 2024, with the difference between the Ministry of Defence and the forensic institute. Amber dominates until 2021 in Antioquia, Cauca, Chocó and Córdoba; from 2022 more cells turn blue.",
    } as T,
    caption: {
      es: "MinDefensa menos Medicina Legal. Ámbar: MinDefensa cuenta más. Azul: Medicina Legal cuenta más. Sin color: la diferencia cabe en la tolerancia. Se ve una parte; la página en vivo trae todos los departamentos y los otros dos pares.",
      en: "Ministry of Defence minus forensic institute. Amber: the Ministry counts more. Blue: the institute counts more. No colour: the gap is within tolerance. This is an excerpt; the live page, in Spanish, has every department and the other two pairs.",
    } as T,
  },
  steps: [
    {
      id: "ingest",
      title: { es: "Ingesta", en: "Ingestion" } as T,
      text: {
        es: "Python y DuckDB leen las tres fuentes por la API de datos.gov.co y guardan una foto en Parquet por cada publicación. Repetir la descarga no duplica nada, y si la suma no coincide con el total del portal, falla.",
        en: "Python and DuckDB read the three sources through the datos.gov.co API and save one Parquet snapshot per release. Re-running it duplicates nothing, and if the sum doesn't match the portal's total, it fails.",
      } as T,
    },
    {
      id: "reconcile",
      title: { es: "Conciliación", en: "Reconciliation" } as T,
      text: {
        es: "dbt lleva todo a los mismos códigos de departamento y compara las fuentes de dos en dos. Las pruebas unitarias cubren la tolerancia y la limpieza de códigos; otra prueba revisa que no se pierda ninguna víctima.",
        en: "dbt maps everything to the same department codes and compares the sources in pairs. Unit tests cover the tolerance and the code clean-up; another test checks that no victim gets lost.",
      } as T,
    },
    {
      id: "orchestrate",
      title: { es: "Orquestación", en: "Orchestration" } as T,
      text: {
        es: "Un DAG de Airflow 3 descarga las fuentes en paralelo y después concilia. Reintenta la red, pero no las pruebas de datos. Se levanta con Docker, y cada push comprueba que el DAG carga.",
        en: "An Airflow 3 DAG downloads the sources in parallel and then reconciles them. It retries the network, but not the data tests. It runs in Docker, and every push checks that the DAG loads.",
      } as T,
    },
    {
      id: "publish",
      title: { es: "Publicación", en: "Publishing" } as T,
      text: {
        es: "GitHub Actions corre cada mes los mismos comandos que el DAG y publica la página en GitHub Pages. Así no hay que pagar un Airflow encendido todo el día.",
        en: "GitHub Actions runs the same commands as the DAG every month and publishes the page to GitHub Pages. That way there's no need to pay for an always-on Airflow.",
      } as T,
    },
  ],
  honest: {
    es: "Que no cuadren no significa que alguna entidad mienta: una registra el caso policial, otra la necropsia y otra el proceso penal. Tampoco son del todo independientes, porque la Policía y la Fiscalía intercambian registros. El proyecto muestra dónde y cuánto se separan; el porqué lo tiene que explicar cada entidad.",
    en: "A mismatch doesn't mean anyone is lying: one body records the police case, another the autopsy and another the criminal proceeding. They aren't fully independent either, since the police and the prosecutor's office exchange records. The project shows where and by how much they diverge; the why is for each body to explain.",
  } as T,
  limits: {
    es: [
      "La tolerancia (10 víctimas o 5 %) es una decisión mía; con otra cambia cuántos departamentos cuadran.",
      "La Fiscalía entra desde 2018 y las cifras definitivas de Medicina Legal llegan a 2024.",
      "No sirve para ordenar departamentos por violencia: no tiene en cuenta su población.",
    ],
    en: [
      "The tolerance (10 victims or 5%) is my own call; a different one changes how many departments match.",
      "The prosecutor's data starts in 2018, and the forensic institute's final figures run to 2024.",
      "It can't be used to rank departments by violence: it doesn't account for population.",
    ],
  } as Record<Lang, string[]>,
  stack: ["Python", "Airflow", "dbt", "DuckDB", "Docker", "Parquet", "Socrata API", "GitHub Actions", "GitHub Pages"],
  links: [
    { label: { es: "Página en vivo", en: "Live page" } as T, href: homicidios },
    { label: { es: "Código", en: "Code" } as T, href: "https://github.com/Fabio-data/un-homicidio-tres-cifras" },
    { label: { es: "Datos en CSV", en: "CSV data" } as T, href: `${homicidios}conciliacion.csv` },
  ],
};

// Orden de la sección de proyectos: el más reciente primero.
export const cases = [caseHomicidios, caseObservatorio, caseModel];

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
      "Construyo pipelines con Airflow en Google Cloud y Microsoft Fabric, además de aplicaciones internas y automatizaciones. También estudio Análisis y Desarrollo de Software en el SENA.",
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
      "I build pipelines with Airflow on Google Cloud and Microsoft Fabric, plus internal applications and automations. I'm also studying Software Analysis and Development at SENA.",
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
