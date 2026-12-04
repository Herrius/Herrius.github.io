# Herrius.github.io — Security Lab

Sitio estático bilingüe (EN/ES) construido con **Astro Starlight** y **starlight-theme-black**, adaptado a paleta `#000000` / `#F2F0EB` / `#F06428` y desplegado automáticamente en **GitHub Pages** (`https://herrius.github.io/`).

## Estructura del contenido

- `src/content/docs/` — Versión principal en inglés (publicada en `/`).
- `src/content/docs/es/` — Versión en español (publicada en `/es/`).
- `src/styles/custom.css` — Overrides de paleta y tipografía (`Inter` + `JetBrains Mono`).
- `astro.config.mjs` — Configuración de Starlight, idiomas y navegación.
- `.github/workflows/deploy.yml` — Compilación y despliegue automático en cada `push` a `main`.

## Cómo agregar un nuevo experimento

1. Crea el archivo en inglés en `src/content/docs/experiments/nombre-del-experimento.md` y su versión en español en `src/content/docs/es/experiments/nombre-del-experimento.md`.
2. Si deseas listarlo manualmente en la barra lateral, agrégalo bajo `sidebar` en `astro.config.mjs` (o usa `autogenerate: { directory: 'experiments' }`).
3. Previsualiza en local:

```bash
npm run dev
```

4. Valida el build antes de subir:

```bash
npm run build
```

5. Publica en GitHub Pages:

```bash
git add .
git commit -m "Agregar experimento: <nombre>"
git push
```
