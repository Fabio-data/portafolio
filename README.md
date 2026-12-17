# Portafolio de Fabio Marulanda

Sitio estático en Astro, en español e inglés. La portada es una "refinería de datos" en 3D (Three.js + GSAP).

- Contenido (todos los textos): `src/i18n.ts`
- Home: `src/components/Refinery.astro` · escena 3D: `src/scripts/refinery/scene.ts`
- Caso de proyecto: `src/components/Case.astro`

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

En Netlify el dominio se detecta solo. En otro hosting, define `SITE_URL` al compilar.

## Licencia

El código está bajo licencia [MIT](LICENSE). Los textos, la foto y las capturas son míos y no entran en esa licencia.
