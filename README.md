# Portafolio de Fabio Marulanda

Sitio estático en Astro, en español e inglés. 14.021 cubos forman las gráficas de los proyectos, la experiencia y el retrato, con WebGL2 y sin librerías 3D. Cada gráfica dice cuánto vale un cubo.

- Contenido (todos los textos): `src/i18n.ts`
- Portada: `src/components/Home.astro` · estilos: `src/styles/site.css`
- Cubos: `src/scripts/grains/` (`shapes.ts` define las formas y las cámaras, `engine.ts` los dibuja y `main.ts` los une al scroll)
- `src/assets/observatorio.bin`: los 8.493 conjuntos de la foto del 2026-12-15, ordenados por días sin cambios. Son enteros de 16 bits: 15 para los días y el más alto para marcar los atrasados
- Caso de proyecto: `src/components/Case.astro`

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

En Netlify el dominio se detecta solo. En otro hosting, define `SITE_URL` al compilar.

## Licencia

El código está bajo licencia [MIT](LICENSE). Los textos, la foto y las capturas son míos y no entran en esa licencia.
