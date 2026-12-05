export type Locale = 'en' | 'es';
export type BgKey = 'gandalf' | 'pyrit' | 'garak' | 'web-api' | 'cloud-ci';
export type CategoryKey = 'all' | 'ai' | 'web' | 'mobile' | 'cloud' | 'network';

export interface ResearchPost {
  slug: string;
  title: string;
  date: string;
  category: Exclude<CategoryKey, 'all'>;
  tags: string[];
  excerpt: string;
  bgKey?: BgKey;
  bgLines?: string[];
  href: string;
}

export interface CategoryItem {
  key: CategoryKey;
  label: string;
}

export interface FeedLocaleData {
  srHeading: string;
  topLinks: {
    github: string;
    linkedin: string;
    experiments: string;
    protocol: string;
  };
  categories: CategoryItem[];
  emptyAllTitle: string;
  emptyAllBody: string;
  emptyTitle: string;
  emptyBody: string;
  showAllLabel: string;
  filterPrefix: string;
  clearFilter: string;
  readMore: string;
  footerText: string;
  posts: ResearchPost[];
}

export const feedData: Record<Locale, FeedLocaleData> = {
  en: {
    srHeading: 'Enrique Ubaldo Offensive Security Research',
    topLinks: {
      github: 'GitHub',
      linkedin: 'LinkedIn',
      experiments: 'Experiments',
      protocol: 'Protocol',
    },
    categories: [
      { key: 'all', label: 'All' },
      { key: 'ai', label: 'Artificial Intelligence' },
      { key: 'web', label: 'Web & API' },
      { key: 'mobile', label: 'Mobile / Android' },
      { key: 'cloud', label: 'Cloud & DevSecOps' },
      { key: 'network', label: 'Network & Red Team' },
    ],
    emptyAllTitle: 'No published articles yet.',
    emptyAllBody:
      'New offensive security writeups and reproducible lab notes are being prepared and will be published here soon.',
    emptyTitle: 'No published writeups in this category yet.',
    emptyBody:
      'This research track is active in the lab and new reproducible notes will be published here once controlled tests are completed.',
    showAllLabel: 'Show all posts',
    filterPrefix: 'Filtered by tag:',
    clearFilter: 'Clear filter',
    readMore: 'Read More »',
    footerText: 'Enrique Ubaldo · Applied Offensive Security Research · Isolated lab environments only',
    posts: [],
  },
  es: {
    srHeading: 'Investigación en Seguridad Ofensiva de Enrique Ubaldo',
    topLinks: {
      github: 'GitHub',
      linkedin: 'LinkedIn',
      experiments: 'Experimentos',
      protocol: 'Protocolo',
    },
    categories: [
      { key: 'all', label: 'Todos' },
      { key: 'ai', label: 'Inteligencia Artificial' },
      { key: 'web', label: 'Web y API' },
      { key: 'mobile', label: 'Mobile / Android' },
      { key: 'cloud', label: 'Cloud y DevSecOps' },
      { key: 'network', label: 'Redes y Red Team' },
    ],
    emptyAllTitle: 'Aún no hay artículos publicados.',
    emptyAllBody:
      'Los nuevos writeups de seguridad ofensiva y notas de laboratorio reproducibles se irán publicando aquí próximamente.',
    emptyTitle: 'Aún no hay publicaciones en esta categoría.',
    emptyBody:
      'Esta línea de investigación está activa en el laboratorio y se irá completando con notas reproducibles conforme avancen las pruebas controladas.',
    showAllLabel: 'Ver todas las publicaciones',
    filterPrefix: 'Filtrado por etiqueta:',
    clearFilter: 'Limpiar filtro',
    readMore: 'Leer más »',
    footerText: 'Enrique Ubaldo · Investigación Aplicada en Seguridad Ofensiva · Solo entornos aislados',
    posts: [],
  },
};
