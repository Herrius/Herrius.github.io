# Herrius.github.io — Security Lab

Sitio estático bilingüe (EN/ES) construido con **MkDocs Material** y `mkdocs-static-i18n`, desplegado automáticamente en **GitHub Pages** mediante GitHub Actions (`https://herrius.github.io/`).

## Estructura del contenido

- `docs/en/` — Versión principal en inglés (publicada en `/`).
- `docs/es/` — Versión en español (publicada en `/es/`).
- `mkdocs.yml` — Configuración de navegación, tema y plugin i18n.
- `.github/workflows/deploy.yml` — Compilación estricta y despliegue automático en cada `push` a `main`.

## Cómo agregar un nuevo experimento

1. Crea el archivo en inglés en `docs/en/experiments/nombre-del-experimento.md` y su equivalente en español en `docs/es/experiments/nombre-del-experimento.md`.
2. Añade la ruta en la sección `nav` de `mkdocs.yml` (y su traducción bajo `nav_translations` en el idioma `es` si agregas títulos nuevos).
3. Previsualiza en local sin instalar paquetes globales:

```bash
uv run --python 3.12 --with-requirements requirements.txt mkdocs serve
```

4. Valida antes de subir (debe terminar sin errores ni advertencias):

```bash
uv run --python 3.12 --with-requirements requirements.txt mkdocs build --strict
```

5. Publica en GitHub Pages:

```bash
git add .
git commit -m "Agregar experimento: <nombre>"
git push
```
