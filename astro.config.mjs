// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";

const fontsource = (pkg, file) => `./node_modules/@fontsource-variable/${pkg}/files/${file}`;

const site = process.env.SITE_URL ?? process.env.URL;

export default defineConfig({
  site,
  integrations: [sitemap({ filter: (page) => new URL(page).pathname !== "/" })],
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
