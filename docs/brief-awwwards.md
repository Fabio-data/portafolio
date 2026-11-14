# Brief — Portafolio v2 (estándar Awwwards)

> **Superado el 2026-11-14.** Este concepto (solo tipográfico, "Un solo registro") se construyó y se
> descartó por falta de imagen e interacción. El diseño vigente es la **Refinería de datos**: escena
> 3D isométrica en `src/scripts/refinery/scene.ts` y home en `src/components/Refinery.astro`.
> Se conserva como registro de la decisión.

Fecha: 2026-11-14 · Skill: `awwwards` · Estado: construido (Fases 0–6). Pendiente: dominio y despliegue.

## Fase 0 — Concepto

> **El portafolio de un ingeniero de datos donde hacer scroll ejecuta un pipeline: los
> registros de mi carrera entran sucios y duplicados, y lo que lees es la salida limpia.**

Prueba sin animación: la versión estática muestra cada etapa con su entrada cruda (tachada,
con errores marcados) junto a la salida limpia (validada). La idea se entiende igual.

Por qué reemplaza lo anterior: el estilo japonés venía de Kigo y no decía nada del oficio;
cuatro ilustraciones eran de Kigo (sin licencia). Todo eso sale. El sitio pasa a ser
tipográfico: no necesita ilustraciones ni fotos de stock, y pesa una fracción.

| Eje | Decisión |
|---|---|
| Estructura | Narrativa lineal = una ejecución de un DAG con 5 tareas. Proyectos = índice dentro de `load`. |
| Ritmo | Medio. 7 beats en la home. Aire generoso entre etapas. |
| Tipografía | Técnico-editorial: grotesca variable + monoespaciada variable para datos y etiquetas. |
| Color | Papel claro + tinta. Un acento con un solo trabajo: **dato validado** (✓). Rojo solo para errores en datos crudos. |
| Imagen | Tipográfica. Única imagen real: captura de la app del modelo de desistimiento. Foto propia opcional. |
| Movimiento | Mecánico y decidido (`--ease-snap`), por pasos, como un proceso que avanza. Nada elástico. |
| Sonido | Ninguno. |
| Momento firma | "Un solo registro": tres registros duplicados y sucios sobre mí se normalizan y se fusionan en uno. |

Registro: **técnico-editorial** (brutalismo controlado: retícula visible, metadatos en esquinas,
tablas reales, sin sombras ni degradados).

### Beat list (home)

| # | Tarea | Propósito | Evento visual único |
|---|---|---|---|
| 1 | `extract` | Portada: titular "Datos que fluyen." + lead + tabla de registros crudos | Las filas sucias entran en streaming al cargar (≤1,2 s) |
| 2 | `transform` | Momento firma; termina en el perfil | Las celdas se normalizan y los duplicados se fusionan en un registro |
| 3 | `validate` | Experiencia como tabla validada (periodo, empresa, rol, checks) | Los ✓ de cada fila se resuelven en secuencia |
| 4 | `load` | Casos: modelo de desistimiento + trabajo anonimizado con cifras | Columna fija de metadatos + columna de relato; contadores de métricas |
| 5 | `serve` | Herramientas y formación como esquema | Ninguno (descanso visual) |
| 6 | `success` | Contacto: "¿Tienes datos que no fluyen?" | La barra de estado cierra la ejecución: `run ok · 00:02:41` (= tiempo real de la visita) |
| 7 | pie | Metadatos reales: Medellín 6.2442° N 75.5812° W, hora local, commit del build | — |

Sistema persistente (para que no sea solo un hero): **barra de estado del DAG** fija con
`extract ▸ transform ▸ validate ▸ load ▸ serve`. Marca la etapa actual (en curso / ✓) y es
también la navegación. Orientación siempre visible.

### Páginas

- `/es/` y `/en/` — home.
- `/es/proyectos/modelo-desistimiento/` (y EN) — caso completo con el mismo sistema.
- 404 propia: `task failed · 404 record not found` con botón de reintento.
- Se eliminan las páginas por grupo (`/proyectos/[grupo]`): con 0–1 proyectos cada una
  quedaban vacías, y el jurado siempre entra a las internas.

### Inventario de contenido

| Contenido | Estado |
|---|---|
| Perfil, experiencia, stack, formación (ES/EN) | Existe en `src/i18n.ts` |
| Caso: modelo de desistimiento | Existe (enlaces, 7/10 detectados). Falta captura de la app. |
| Casos anonimizados de trabajo (Conconcreto, Saferite, Sodexo) | **Falta: cifras aproximadas de Fabio** |
| Diplomado sin institución (`place: ""`) | **Falta: completar o quitar** |
| Tarjetas "En construcción" | Se ocultan hasta que existan |
| Ilustraciones Kigo y láminas del Met | Se eliminan |
| Foto propia | Opcional |
| CV actualizado (PDF) | Pendiente |

## Fase 1 — Sistema de dirección de arte

### Tipografía (OFL, autoalojadas, subset latino)

- **Instrument Sans** (variable `wght` 400–700, `wdth` 75–100): display, títulos y texto.
- **Martian Mono** (variable `wght` 100–800, `wdth` 75–112.5): datos, etiquetas, metadatos y la barra de estado.
- Roles: `display`, `h1`, `h2`, `h3`, `body`, `body-sm`, `label`, `mono`, `data`.
- Escala 1.333, fluida con `clamp()` de 360 a 1600 px. Cuerpo `--step-0`, nunca <16 px.
- `tabular-nums` en todas las cifras. `text-wrap: balance` en títulos, `pretty` en cuerpo.

### Color (OKLCH)

```css
--bg:        oklch(97.5% 0.006 95);   /* papel de libro contable */
--bg-elev:   oklch(99% 0.004 95);
--ink:       oklch(21% 0.02 255);
--ink-muted: oklch(47% 0.015 255);
--line:      oklch(87% 0.01 255);
--valid:     oklch(50% 0.14 155);     /* único acento: dato validado ✓ */
--error:     oklch(55% 0.19 28);      /* solo errores en datos crudos ✕ */
--focus:     var(--ink);
```

Ningún significado depende solo del tono: ✓ / ✕, subrayado ondulado en errores, etiqueta de
estado en texto. Contrastes verificados con herramienta en la Fase 5.
Grano al 3 % sobre `--bg` (SVG en mosaico, estático).

### Retícula y espacio

- 12 columnas (escritorio) / 6 (tablet) / 4 (móvil), `--gutter` fluido, máximo 1440 px.
- Escala de espacios única (`--space-3xs` … `--space-3xl`), base de 8 px.
- Ruptura deliberada: la tabla del momento firma sangra a ancho completo; nada más lo hace.
- Metadatos mono en las esquinas: índice de etapa, coordenadas, hora en Medellín.
- Un radio (`--radius: 2px`) o ninguno. Sin sombras.

### Lenguaje de movimiento

```css
--dur-fast: 0.18s; --dur-base: 0.4s; --dur-slow: 0.9s;
--ease-snap: cubic-bezier(0.16, 1, 0.3, 1);   /* familia única */
```

Revelado base: `y: 16px`, `autoAlpha`, `once: true`, por grupos. Nada encima del pliegue se
revela con scroll.

## Fase 2 — Momento firma

```
NAME:       Un solo registro
TRIGGER:    carga (streaming de filas) + rango de scroll del hero (fijado ~120vh escritorio)
PHASES:     A 0–25 %  tres duplicados sucios de "Fabio Marulanda" con errores marcados ✕
                      ("fabio  marulanda" · NULL · MEDELLIN · 2021/02 · feb-21 · 01-02-2021…)
            B 25–65 % cada celda se normaliza: scramble de caracteres + morph wdth 75→100,
                      ✕ → ✓; se muestra la regla aplicada (trim · unaccent · title_case)
            C 65–100% los duplicados colapsan en un registro dorado:
                      Fabio Andrés Marulanda | Ingeniero de datos | Medellín, CO | desde 2021-02
                      la barra de estado marca transform ✓ y el registro entra al Perfil
DURATION:   ligado al scroll (scrub); el streaming inicial ≤1,2 s
INPUT:      scroll (repetible: subir deshace la limpieza). Las reglas aplicadas aparecen en un
            log visible bajo la tabla (sin hover: sirve igual en táctil y con teclado)
FALLBACK:   sin JS → antes/después estático; el registro limpio vive en el HTML
MOBILE:     tres duplicados en formato ficha; se fija solo la tabla, centrada (la portada
            entera no cabe en 844 px). Si ni la tabla cabe, scrub sin fijar
PERF:       medido con CPU 4×: 59–60 fps tras la primera pasada (el subrayado de error se
            quita al empezar cada celda; redibujarlo con el morph de ancho costaba ~10 fps)
REDUCED:    sin fijar ni scramble: antes/después estático (crudos tachados ✕ sobre el
            registro limpio ✓), fundido ≤0,2 s
FIRST 3s:   titular y lead visibles en el primer pintado; filas entrando; la barra muestra
            "extract ● running"; a los 2 s aparece "scroll ↓ para ejecutar transform"
```

El contenido limpio vive en el HTML (SEO y lectores de pantalla); lo sucio es decorativo.

## Siguiente: Fase 3

Stack: Astro (existente, estático) + GSAP (ScrollTrigger). Lenis por decidir con
`references/07-scroll.md`: un registro mecánico pide un scroll nativo y preciso.
