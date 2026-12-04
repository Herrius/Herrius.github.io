import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightThemeBlack from 'starlight-theme-black';

export default defineConfig({
  site: 'https://herrius.github.io',
  integrations: [
    starlight({
      title: 'Enrique Ubaldo',
      description: 'Applied Offensive Security Lab — Web/API, Cloud/DevSecOps & AI/LLM Security',
      defaultLocale: 'root',
      locales: {
        root: {
          label: 'English',
          lang: 'en',
        },
        es: {
          label: 'Español',
          lang: 'es',
        },
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/Herrius',
        },
        {
          icon: 'linkedin',
          label: 'LinkedIn',
          href: 'https://www.linkedin.com/in/herrius',
        },
      ],
      plugins: [
        starlightThemeBlack({
          navLinks: [
            {
              slug: 'experiments',
              translations: {
                en: 'Experiments',
                es: 'Experimentos',
              },
            },
            {
              slug: 'methodology',
              translations: {
                en: 'Method',
                es: 'Método',
              },
            },
          ],
          docs: {
            showMarkdownActions: false,
          },
        }),
      ],
      sidebar: [
        {
          label: 'Research Lab',
          translations: {
            es: 'Laboratorio',
          },
          items: [
            {
              label: 'Experiments Overview',
              translations: {
                es: 'Resumen de Experimentos',
              },
              slug: 'experiments',
            },
            {
              label: 'Lab Method & Scope',
              translations: {
                es: 'Método y Alcance',
              },
              slug: 'methodology',
            },
          ],
        },
      ],
      customCss: [
        '@fontsource/inter/400.css',
        '@fontsource/inter/500.css',
        '@fontsource/inter/600.css',
        '@fontsource/inter/700.css',
        '@fontsource/jetbrains-mono/400.css',
        '@fontsource/jetbrains-mono/600.css',
        './src/styles/custom.css',
      ],
    }),
  ],
});
