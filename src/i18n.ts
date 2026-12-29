// Todo el contenido del sitio vive aquí, en español e inglés.
import appShot from "./assets/proyecto-app.png";
import obsShot from "./assets/proyecto-observatorio.png";
import obsFranjas from "./assets/observatorio-franjas.png";
import conShot from "./assets/proyecto-contratos.png";
import conBarras from "./assets/contratos-barras.png";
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

export const sections: Record<Lang, { ids: string[]; labels: string[]; navLabel: string }> = {
  es: {
    ids: ["planta", "proyectos", "perfil", "experiencia", "contacto"],
    labels: ["Qué hago", "Proyectos", "Perfil", "Experiencia", "Contacto"],
    navLabel: "Secciones",
  },
  en: {
    ids: ["plant", "projects", "profile", "experience", "contact"],
    labels: ["What I do", "Projects", "Profile", "Experience", "Contact"],
    navLabel: "Sections",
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

export const stack = [
  "Python", "SQL", "PySpark", "Databricks", "Airflow", "dbt", "DuckDB", "ETL", "APIs", "Web scraping",
  "Google Cloud", "Microsoft Fabric", "GitHub Actions", "SAP", "SharePoint",
  "n8n", "Power Automate", "Bots",
  "Power BI", "Looker Studio", "Pandas", "scikit-learn", "LightGBM",
];

/* ---------- Experiencia ---------- */

export const experience: { period: T; role: T; company: string; beat: string; key?: T; points: Record<Lang, string[]> }[] = [
  {
    period: { es: "2026-07 — hoy", en: "2026-07 — now" },
    role: { es: "Analista de Datos y Automatizaciones", en: "Data & Automation Analyst" },
    company: "Conconcreto",
    beat: "conconcreto",
    key: { es: "Un cubo es un DAG. Aquí hay 160.", en: "One cube is one DAG. Here are 160." },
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
    beat: "sodexo",
    key: { es: "Un cubo es un informe. Aquí hay 1.000.", en: "One cube is one report. Here are 1,000." },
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
    beat: "saferite",
    key: { es: "Un cubo es una página. Aquí hay 300.", en: "One cube is one page. Here are 300." },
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
    beat: "sievert",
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
    place: "Politécnico Colombiano Jaime Isaza Cadavid",
    when: { es: "Diplomado", en: "Diploma" },
  },
];

/* ---------- Cifra destacada de cada empresa (se muestra junto a su experiencia) ---------- */

export const metrics: Record<string, { value: number; suffix: string; label: T }> = {
  Conconcreto: { value: 160, suffix: "+", label: { es: "DAGs en Airflow, en equipo", en: "Airflow DAGs, team effort" } },
  Sodexo: { value: 1000, suffix: "+", label: { es: "informes de Power BI", en: "Power BI reports" } },
  "Saferite Solutions": { value: 300, suffix: "+", label: { es: "páginas con scraping", en: "pages scraped" } },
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
  beat: "modelo",
  tone: "pale",
  flip: true,
  key: {
    es: "Un cubo es una solicitud del conjunto de prueba. Hay 6.734; en naranja, las que terminaron en desistimiento.",
    en: "One cube is one application from the test set. There are 6,734; the orange ones ended in a drop-off.",
  } as T,
  marks: {
    es: ["1.758\navisa\ny desiste", "695\nno avisa\ny desiste", "1.854\navisa\ny sigue", "2.427\nno avisa\ny sigue"],
    en: ["1,758\nflagged, left", "695\nmissed, left", "1,854\nflagged, stayed", "2,427\nnot flagged, stayed"],
  } as Record<Lang, string[]>,
  headline: { value: "7/10", label: { es: "desistimientos detectados", en: "drop-offs caught" } as T },
  result: {
    es: "Con un umbral de 0,30 detecta 7 de cada 10 clientes que desisten. A cambio, marca a más de la mitad (54 %), y solo una de cada dos alertas es real.",
    en: "At a 0.30 threshold it catches 7 out of 10 customers who drop off. The cost: it flags more than half of them all (54%), and only one in two alerts is real.",
  } as T,
  facts: [
    { k: { es: "solicitudes", en: "applications" } as T, v: { es: "33.668", en: "33,668" } as T },
    { k: { es: "desisten", en: "drop off" } as T, v: { es: "36 %", en: "36%" } as T },
    { k: { es: "umbral", en: "threshold" } as T, v: { es: "0,30", en: "0.30" } as T },
    { k: { es: "recall", en: "recall" } as T, v: { es: "0,72", en: "0.72" } as T },
  ],
  models: [
    { name: { es: "Dummy (clase mayoritaria)", en: "Dummy (majority class)" } as T, roc: 0.5, pr: 0.36, f1: 0 },
    { name: { es: "Regresión logística", en: "Logistic regression" } as T, roc: 0.63, pr: 0.48, f1: 0.52 },
    { name: { es: "LightGBM sin calibrar", en: "LightGBM, uncalibrated" } as T, roc: 0.72, pr: 0.62, f1: 0.57 },
    { name: { es: "LightGBM calibrado", en: "LightGBM, calibrated" } as T, roc: 0.72, pr: 0.62, f1: 0.58, best: true },
  ],
  steps: [
    {
      title: { es: "Preparación", en: "Preparation" } as T,
      text: {
        es: "Uso solo solicitudes con estado final, quito los identificadores y el género, y anulo las edades imposibles. Después calculo cuatro variables: capacidad de pago, endeudamiento, solicitud sobre ingreso y estrés financiero. La app usa la misma función que el entrenamiento.",
        en: "I keep only applications with a final status, drop identifiers and gender, and null impossible ages. Then I compute four features: repayment capacity, debt load, request over income and financial stress. The app uses the same function as training.",
      } as T,
    },
    {
      title: { es: "Modelado", en: "Modelling" } as T,
      text: {
        es: "Pipeline con imputación y One-Hot, LightGBM con scale_pos_weight para el desbalance y RandomizedSearchCV optimizando PR-AUC.",
        en: "Pipeline with imputation and one-hot encoding, LightGBM with scale_pos_weight for the imbalance, and RandomizedSearchCV optimising PR-AUC.",
      } as T,
    },
    {
      title: { es: "Calibración y umbral", en: "Calibration & threshold" } as T,
      text: {
        es: "Calibración isotónica con validación cruzada sobre train; el umbral lo elijo por F1 en validación, con datos que el modelo no vio, y lo evalúo una sola vez en test.",
        en: "Isotonic calibration with cross-validation on train; I pick the threshold by F1 on validation, with data the model never saw, and evaluate it once on test.",
      } as T,
    },
    {
      title: { es: "Interpretabilidad", en: "Interpretability" } as T,
      text: {
        es: "Importancia de variables y SHAP, publicados en el informe de Quarto.",
        en: "Feature importance and SHAP, published in the Quarto report.",
      } as T,
    },
  ],
  honest: {
    es: "El modelo distingue a medias quién va a desistir (ROC-AUC 0,72), aunque mejora a la regresión logística (PR-AUC de 0,48 a 0,62). El porcentaje sí es confiable: en el test, entre los clientes a los que les da cerca de 60 %, desiste cerca del 60 %. Es un ejercicio que cualquiera puede repetir, no un modelo de producción.",
    en: "The model is only fair at telling who will drop off (ROC-AUC 0.72), though it beats logistic regression (PR-AUC from 0.48 to 0.62). The percentage can be trusted: on the test set, among customers scored around 60%, about 60% drop off. It is an exercise anyone can re-run, not a production model.",
  } as T,
  limits: {
    es: [
      "Los datos vienen de un solo conjunto de solicitudes: los resultados pueden no servir para otra cartera.",
      "Validación con partición aleatoria, no temporal; en producción habría que validar con solicitudes posteriores.",
    ],
    en: [
      "The data comes from a single set of applications: results may not carry over to another loan book.",
      "Random rather than temporal split; in production it should be validated on later applications.",
    ],
  } as Record<Lang, string[]>,
  stack: ["Python", "LightGBM", "scikit-learn", "Streamlit", "Quarto", "pytest", "GitHub Actions"],
  links: [
    { label: { es: "App en vivo", en: "Live app" } as T, href: "https://modelo-desistimiento-de-clientes-gvdkeqyvdkx8gyfinsabmx.streamlit.app/" },
    { label: { es: "Código", en: "Code" } as T, href: "https://github.com/Fabio-data/Modelo-Desistimiento-de-clientes" },
    { label: { es: "Informe", en: "Report" } as T, href: "https://fabio-data.github.io/Modelo-Desistimiento-de-clientes/" },
  ],
};

/* ---------- Caso: observatorio de datos abiertos ---------- */

const observatorio = "https://fabio-data.github.io/observatorio-datos-abiertos/";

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
  beat: "observatorio",
  tone: "blue",
  flip: false,
  key: {
    es: "Un cubo es un conjunto de datos. Hay 8.493: cuanto más alto, más días sin cambios. En ámbar, los atrasados.",
    en: "One cube is one dataset. There are 8,493: the higher it sits, the longer without changes. Amber means overdue.",
  } as T,
  marks: { es: ["actualizado hoy", "3.807 días sin cambios"], en: ["updated today", "3,807 days without changes"] } as Record<Lang, string[]>,
  headline: { value: "8/10", label: { es: "conjuntos públicos atrasados", en: "public datasets overdue" } as T },
  result: {
    es: "6.815 de 8.493 conjuntos van atrasados. De los atrasados, el más consultado es el de casos de COVID-19: promete actualizarse a diario y lleva 1.062 días quieto.",
    en: "6,815 of 8,493 datasets are overdue. The most viewed of the overdue ones, COVID-19 cases, promises daily updates and has sat still for 1,062 days.",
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
      title: { es: "Ingesta", en: "Ingestion" } as T,
      text: {
        es: "Una sola llamada a la API de Socrata trae el catálogo completo. La foto del día se guarda en Parquet dentro del repositorio antes de correr nada más: si algo falla después, el día no se pierde.",
        en: "A single call to the Socrata API pulls the whole catalogue. The day's snapshot is saved as Parquet in the repository before anything else runs: if a later step fails, the day isn't lost.",
      } as T,
    },
    {
      title: { es: "Modelos", en: "Models" } as T,
      text: {
        es: "dbt sobre DuckDB: las fotos pasan por staging, el plazo de cada frecuencia vive en un seed y estado_conjuntos decide quién está al día. Las pruebas de dbt corren en cada push.",
        en: "dbt on DuckDB: snapshots go through staging, each frequency's deadline lives in a seed and estado_conjuntos decides who is up to date. dbt tests run on every push.",
      } as T,
    },
    {
      title: { es: "Historial", en: "History" } as T,
      text: {
        es: "Cada foto se compara con la anterior: cambios_columnas registra qué conjuntos agregaron o quitaron columnas, un cambio que rompe en silencio los análisis de quien los usa.",
        en: "Each snapshot is compared with the previous one: cambios_columnas records which datasets added or dropped columns, a change that silently breaks the analyses of anyone using them.",
      } as T,
    },
    {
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
const contratos = "https://fabio-data.github.io/contratos-que-cambian/";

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
  beat: "homicidios",
  tone: "grave",
  flip: true,
  key: {
    es: "Un cubo es una víctima en la cifra de Medicina Legal para 2024. En ámbar, las 725 que separan su total del de la Fiscalía.",
    en: "One cube is one victim in the forensic institute's 2024 count. In amber, the 725 between its total and the prosecutor's.",
  } as T,
  marks: { es: ["Fiscalía: 13.296", "Medicina Legal: 14.021"], en: ["Prosecutor: 13,296", "Forensic institute: 14,021"] } as Record<Lang, string[]>,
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
      title: { es: "Ingesta", en: "Ingestion" } as T,
      text: {
        es: "Python y DuckDB leen las tres fuentes por la API de datos.gov.co y guardan una foto en Parquet por cada publicación. Repetir la descarga no duplica nada, y si la suma no coincide con el total del portal, falla.",
        en: "Python and DuckDB read the three sources through the datos.gov.co API and save one Parquet snapshot per release. Re-running it duplicates nothing, and if the sum doesn't match the portal's total, it fails.",
      } as T,
    },
    {
      title: { es: "Conciliación", en: "Reconciliation" } as T,
      text: {
        es: "dbt lleva todo a los mismos códigos de departamento y compara las fuentes de dos en dos. Las pruebas unitarias cubren la tolerancia y la limpieza de códigos; otra prueba revisa que no se pierda ninguna víctima.",
        en: "dbt maps everything to the same department codes and compares the sources in pairs. Unit tests cover the tolerance and the code clean-up; another test checks that no victim gets lost.",
      } as T,
    },
    {
      title: { es: "Orquestación", en: "Orchestration" } as T,
      text: {
        es: "Un DAG de Airflow 3 descarga las fuentes en paralelo y después concilia. Reintenta la red, pero no las pruebas de datos. Se levanta con Docker, y cada push comprueba que el DAG carga.",
        en: "An Airflow 3 DAG downloads the sources in parallel and then reconciles them. It retries the network, but not the data tests. It runs in Docker, and every push checks that the DAG loads.",
      } as T,
    },
    {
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

/* ---------- Caso: contratos que cambian ---------- */

// Cifras de la foto del 28 de diciembre de 2026.
export const caseContratos = {
  path: { es: "/es/proyectos/contratos-que-cambian/", en: "/en/projects/contracts-that-change/" } as T,
  title: { es: "Contratos que cambian", en: "Contracts that change" } as T,
  kind: { es: "Proyecto · ingeniería de datos", en: "Project · data engineering" } as T,
  shot: conShot,
  shotAlt: {
    es: "Portada de la página: el título «Contratos que cambian» y el porcentaje de contratos firmados de enero a marzo que tiene días añadidos: 5,9 % en 2024, 14,8 % en 2025 y 36,2 % en 2026.",
    en: "Page cover, in Spanish: the title “Contratos que cambian” and the share of contracts signed from January to March that have added days: 5.9% in 2024, 14.8% in 2025 and 36.2% in 2026.",
  } as T,
  summary: {
    es: "SECOP II muestra cómo está cada contrato público hoy, pero no siempre qué decía ayer. Este pipeline toma una foto diaria de los contratos de Antioquia y guarda cada versión.",
    en: "Colombia's procurement platform, SECOP II, shows each public contract as it is today, but not always what it said yesterday. This pipeline takes a daily snapshot of Antioquia's contracts and keeps every version.",
  } as T,
  beat: "contratos",
  tone: "pale",
  flip: false,
  key: {
    es: "Un cubo son 20 contratos firmados de enero a marzo. En naranja, los que tienen días añadidos.",
    en: "One cube is 20 contracts signed from January to March. Orange means days were added.",
  } as T,
  marks: {
    es: ["2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
    en: ["2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
  } as Record<Lang, string[]>,
  headline: {
    value: "6×",
    label: { es: "más contratos con días añadidos en 2026 que en 2024, en proporción", en: "the share of contracts with added days in 2026 versus 2024" } as T,
  },
  result: {
    es: "Entre los contratos firmados de enero a marzo, los que tienen días añadidos pasaron de 5,9 % en 2024 a 36,2 % en 2026. El porcentaje subió en 100 de las 107 entidades comparadas.",
    en: "Among contracts signed from January to March, those with added days went from 5.9% in 2024 to 36.2% in 2026. The share rose in 100 of the 107 public bodies compared.",
  } as T,
  facts: [
    { k: { es: "contratos seguidos", en: "contracts tracked" } as T, v: { es: "542.225", en: "542,225" } as T },
    { k: { es: "cambiaron en el primer día", en: "changed on day one" } as T, v: { es: "37", en: "37" } as T },
    { k: { es: "corrida", en: "schedule" } as T, v: { es: "diaria", en: "daily" } as T },
    { k: { es: "costo", en: "cost" } as T, v: { es: "US$0", en: "US$0" } as T },
  ],
  figure: {
    src: conBarras,
    title: { es: "Cada vez más contratos con días añadidos", en: "More and more contracts with added days" } as T,
    alt: {
      es: "Barras con el porcentaje de contratos con días añadidos por año de firma: 3,8 en 2019, 7,8 en 2020, 5,5 en 2021, 6,2 en 2022, 6,8 en 2023, 5,9 en 2024, 14,8 en 2025 y 36,2 en 2026.",
      en: "Bars with the percentage of contracts with added days by signing year: 3.8 in 2019, 7.8 in 2020, 5.5 in 2021, 6.2 in 2022, 6.8 in 2023, 5.9 in 2024, 14.8 in 2025 and 36.2 in 2026.",
    } as T,
    caption: {
      es: "Contratos de Antioquia firmados entre enero y marzo, según la foto del 28 de diciembre de 2026. No cuenta los que tienen más de 3.650 días añadidos, que son errores de registro.",
      en: "Antioquia contracts signed between January and March, from the 28 December 2026 snapshot. Chart in Spanish. Contracts with more than 3,650 added days are not counted: they are recording errors.",
    } as T,
  },
  steps: [
    {
      id: "ingest",
      title: { es: "Ingesta", en: "Ingestion" } as T,
      text: {
        es: "GitHub Actions descarga cada día la foto completa con DuckDB, en Parquet y sin datos personales, y la sube a un volumen de Databricks. Si no llegan todos los contratos, falla.",
        en: "Every day GitHub Actions downloads the full snapshot with DuckDB, as Parquet and without personal data, and uploads it to a Databricks volume. If any contract is missing, it fails.",
      } as T,
    },
    {
      id: "check",
      title: { es: "Revisión", en: "Checks" } as T,
      text: {
        es: "PySpark limpia la foto y la rechaza si está vacía, repite contratos o trae menos del 95 % de los vigentes. Una foto mala no toca el historial.",
        en: "PySpark cleans the snapshot and rejects it if it is empty, repeats contracts or has fewer than 95% of the current ones. A bad snapshot never touches the history.",
      } as T,
    },
    {
      id: "history",
      title: { es: "Historial", en: "History" } as T,
      text: {
        es: "Un solo MERGE sobre Delta Lake cierra las versiones que cambiaron y abre las nuevas (SCD2). Vigila estado, inicio, fin, valor y días añadidos.",
        en: "A single MERGE on Delta Lake closes the versions that changed and opens the new ones (SCD2). It watches status, start, end, value and added days.",
      } as T,
    },
    {
      id: "operate",
      title: { es: "Operación", en: "Operations" } as T,
      text: {
        es: "El job de Databricks se despliega desde el repositorio y dice cuántos contratos nuevos y cuántos cambios guardó. Con un resumen de cada corrida, GitHub Actions actualiza la página. Las pruebas corren en Spark local en cada push.",
        en: "The Databricks job is deployed from the repository and reports how many new contracts and changes it saved. GitHub Actions updates the page with a summary of each run. Tests run on local Spark on every push.",
      } as T,
    },
  ],
  honest: {
    es: "Que un contrato cambie no significa que algo ande mal: es una señal para mirar, no una acusación. Las elecciones no bastan para explicar el salto: en enero de 2022 también se firmó mucho antes de votar, y solo el 6,1 % de esos contratos tiene días añadidos. Tampoco sé todavía si ahora se prorroga más o si se registra mejor; el historial diario empezó el 27 de diciembre de 2026 y aún es corto para responderlo.",
    en: "A contract changing doesn't mean something is wrong: it's a reason to look, not an accusation. Elections alone don't explain the jump: January 2022 also saw a pre-election rush, and only 6.1% of those contracts have added days. I also don't know yet whether contracts are extended more often or just recorded better; the daily history began on 27 December 2026 and is still too short to tell.",
  } as T,
  limits: {
    es: [
      "Solo cubre Antioquia, no todo el país.",
      "Solo se ven los cambios desde el 27 de diciembre de 2026; lo anterior no se puede reconstruir.",
      "Si un contrato desaparece de la fuente, su última versión sigue como vigente.",
    ],
    en: [
      "It only covers Antioquia, not the whole country.",
      "Changes are only visible from 27 December 2026; earlier ones can't be reconstructed.",
      "If a contract disappears from the source, its last version stays as current.",
    ],
  } as Record<Lang, string[]>,
  stack: ["Python", "PySpark", "Databricks", "Delta Lake", "DuckDB", "Parquet", "Socrata API", "GitHub Actions"],
  links: [
    { label: { es: "Página en vivo", en: "Live page" } as T, href: contratos },
    { label: { es: "Código", en: "Code" } as T, href: "https://github.com/Fabio-data/contratos-que-cambian" },
    { label: { es: "Cambios en CSV", en: "Changes as CSV" } as T, href: `${contratos}cambios.csv` },
  ],
};

export const cases = [caseContratos, caseHomicidios, caseObservatorio, caseModel];

/* ---------- Textos de interfaz ---------- */

export const ui = {
  es: {
    title: "Fabio Marulanda — Ingeniero de datos",
    description:
      "Ingeniero de datos en Medellín: pipelines con Airflow, automatizaciones con n8n y Power Automate, y análisis con Power BI. Datos que fluyen.",
    skip: "Saltar al contenido",
    role: "ingeniero de datos",
    heroA: "Datos que",
    heroB: "fluyen.",
    heroLead: "Convierto datos en desorden en datos que se pueden usar. Aquí los cubos acaban siendo datos reales.",
    projectsCta: "Ver proyectos",
    contactCta: "Escríbeme",
    projectsTitle: "Proyectos",
    toolsTitle: "Herramientas",
    educationTitle: "Formación",
    photoKey: "Mi retrato, con los mismos cubos. A más sombra, cubo más grande.",
    motionOn: "Animar",
    motionOff: "Pausar",
    caseNext: "Siguiente proyecto",
    profileTitle: "Empecé leyendo datos. Ahora los muevo.",
    profile: [
      "Soy Fabio, ingeniero de datos. Empecé analizándolos, así que sé qué necesita ver alguien cuando abre un tablero. Por eso cuido cómo llegan los datos hasta ahí.",
      "Construyo pipelines con Python, SQL, Airflow, PySpark, Databricks, dbt, Google Cloud y Microsoft Fabric, y automatizaciones con n8n y Power Automate. También estudio Análisis y Desarrollo de Software en el SENA.",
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
    caseCompare: "Comparado con modelos más simples",
    caseCompareNote: "Conjunto de test. Más alto es mejor.",
    caseModel: "Modelo",
    caseHow: "Cómo está hecho",
    caseHonest: "Cómo leer estas cifras",
    caseLimits: "Limitaciones",
    caseStack: "Stack",
  },
  en: {
    title: "Fabio Marulanda — Data engineer",
    description:
      "Data engineer in Medellín: Airflow pipelines, automation with n8n and Power Automate, and analytics with Power BI. Data that flows.",
    skip: "Skip to content",
    role: "data engineer",
    heroA: "Data that",
    heroB: "flows.",
    heroLead: "I turn messy data into data you can use. Here, the cubes end up being real data.",
    projectsCta: "See projects",
    contactCta: "Write to me",
    projectsTitle: "Projects",
    toolsTitle: "Tools",
    educationTitle: "Education",
    photoKey: "My portrait, in the same cubes. Darker areas get bigger cubes.",
    motionOn: "Animate",
    motionOff: "Pause",
    caseNext: "Next project",
    profileTitle: "I started out reading data. Now I move it.",
    profile: [
      "I'm Fabio, a data engineer. I started out analysing data, so I know what someone needs to see when they open a dashboard. That's why I care about how the data gets there.",
      "I build pipelines with Python, SQL, Airflow, PySpark, Databricks, dbt, Google Cloud and Microsoft Fabric, and automations with n8n and Power Automate. I'm also studying Software Analysis and Development at SENA.",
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
    caseCompare: "Compared with simpler models",
    caseCompareNote: "Test set. Higher is better.",
    caseModel: "Model",
    caseHow: "How it's built",
    caseHonest: "How to read these figures",
    caseLimits: "Limitations",
    caseStack: "Stack",
  },
} as const;
