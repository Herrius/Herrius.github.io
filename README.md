# Herrius.github.io: Offensive Security Research

Sitio estático bilingüe (EN/ES) construido con **Astro Starlight** y **starlight-theme-black**, con feed editorial inspirado en `blog.xpnsec.com` sobre paleta propia (`#000000`, `#F2F0EB`, `#F06428`, `Inter` + `JetBrains Mono`), desplegado automáticamente en **GitHub Pages** (`https://herrius.github.io/`).

## Estructura del contenido

- `src/data/posts.ts` — Listado de publicaciones destacadas en portada (EN/ES), etiquetas y fondos vectoriales.
- `src/components/ResearchFeed.astro` — Feed principal con tarjetas, filtro por etiquetas y fondos técnicos SVG.
- `src/content/docs/experiments/` — Artículos completos en inglés (`/`).
- `src/content/docs/es/experiments/` — Artículos completos en español (`/es/`).
- `src/styles/custom.css` — Paleta de identidad, tipografía y estilos del feed.

## Cómo agregar un nuevo experimento

1. Crea el artículo en `src/content/docs/experiments/mi-experimento.md` y su versión en `src/content/docs/es/experiments/mi-experimento.md`.
2. Registra la tarjeta al inicio del arreglo `posts` en `src/data/posts.ts` indicando su `category` (`ai`, `web`, `mobile`, `cloud` o `network`) y, opcionalmente, `bgLines` (arreglo de líneas de terminal para el fondo de la tarjeta).
3. Previsualiza y valida en local:

```bash
npm run dev
npm run build
```

4. Publica en GitHub Pages:

```bash
git add .
git commit -m "Agregar experimento: <nombre>"
git push
```
