// @ts-check
import { defineConfig, fontProviders } from "astro/config";

// Fuentes autoalojadas desde Fontsource (solo subconjunto latino, ejes wght + wdth).
// Astro genera fuentes de respaldo con métricas ajustadas, así el cambio no mueve el layout.
const fontsource = (pkg, file) => `./node_modules/@fontsource-variable/${pkg}/files/${file}`;

// Dominio para canonical, hreflang y og:image. En Vercel se toma solo del proyecto; SITE_URL lo sobrescribe.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL ?? (vercelUrl ? `https://${vercelUrl}` : undefined);

export default defineConfig({
  site,
  // El CSS completo pesa ~5 KB comprimido: incrustarlo evita peticiones que bloquean el render (LCP).
  build: { inlineStylesheets: "always" },
  fonts: [
    {
      name: "Instrument Sans",
      cssVariable: "--font-sans",
      provider: fontProviders.local(),
      fallbacks: ["system-ui", "sans-serif"],
      options: {
        variants: [
          {
            src: [fontsource("instrument-sans", "instrument-sans-latin-standard-normal.woff2")],
            weight: "400 700",
            style: "normal",
            stretch: "75% 100%",
          },
        ],
      },
    },
    {
      name: "Martian Mono",
      cssVariable: "--font-mono",
      provider: fontProviders.local(),
      fallbacks: ["ui-monospace", "monospace"],
      options: {
        variants: [
          {
            src: [fontsource("martian-mono", "martian-mono-latin-standard-normal.woff2")],
            weight: "100 800",
            style: "normal",
            stretch: "75% 112.5%",
          },
        ],
      },
    },
  ],
});
