# Herrius.github.io: Security Lab

Sitio estático bilingüe (EN/ES) construido con **Astro Starlight** y **starlight-theme-black**, adaptado a paleta `#000000` / `#F2F0EB` / `#F06428` con estética de estación de trabajo de investigación y desplegado automáticamente en **GitHub Pages** (`https://herrius.github.io/`).

## Estructura del contenido

- `src/data/workstation.ts` — Fuente central de la portada (`featuredId` para elegir el trabajo destacado por defecto y `nodes` para el árbol e índice en EN/ES).
- `src/components/ResearchWorkstation.astro` — Interfaz interactiva de estación de investigación (árbol de archivos, visor de dossier, tabla filtrable y diagrama).
- `src/content/docs/` — Versión principal en inglés (publicada en `/`).
- `src/content/docs/es/` — Versión en español (publicada en `/es/`).
- `src/styles/custom.css` — Overrides de paleta, tipografía (`Inter` + `JetBrains Mono`) y layout.
- `.github/workflows/deploy.yml` — Compilación y despliegue automático en cada `push` a `main`.

## Cómo agregar un nuevo experimento

1. Crea el archivo en inglés en `src/content/docs/experiments/nombre-del-experimento.md` y su versión en español en `src/content/docs/es/experiments/nombre-del-experimento.md`.
2. Añade la entrada correspondiente en `src/data/workstation.ts` y, si quieres que aparezca primero en la estación de portada, actualiza `featuredId`.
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
