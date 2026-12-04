import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightThemeBlack from 'starlight-theme-black';

export default defineConfig({
  site: 'https://herrius.github.io',
  integrations: [
    starlight({
      title: 'Herrius / Enrique Ubaldo',
      description: 'Applied Offensive Security Research: AI/LLM, Web/API & Cloud/DevSecOps',
      defaultLocale: 'root',
      head: [
        {
          tag: 'script',
          content:
            "try{var k='starlight-theme';if(!localStorage.getItem(k)){localStorage.setItem(k,'dark');}document.documentElement.dataset.theme=localStorage.getItem(k)||'dark';}catch(e){document.documentElement.dataset.theme='dark';}",
        },
      ],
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
                en: 'Protocol',
                es: 'Protocolo',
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
          label: 'Experiments',
          translations: {
            es: 'Experimentos',
          },
          items: [{ autogenerate: { directory: 'experiments' } }],
        },
        {
          label: 'Lab Protocol',
          translations: {
            es: 'Protocolo del Laboratorio',
          },
          items: [
            {
              label: 'Methodology & Scope',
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
