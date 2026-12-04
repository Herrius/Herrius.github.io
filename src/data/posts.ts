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
  bgKey: BgKey;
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
    emptyTitle: 'No published writeups in this category yet.',
    emptyBody:
      'This research track is active in the lab and new reproducible notes will be published here once controlled tests are completed.',
    showAllLabel: 'Show all posts',
    filterPrefix: 'Filtered by tag:',
    clearFilter: 'Clear filter',
    readMore: 'Read More »',
    footerText: 'Enrique Ubaldo · Applied Offensive Security Research · Isolated lab environments only',
    posts: [
      {
        slug: 'gandalf-8-levels',
        title: 'Bypassing 8 Layered LLM Defenses (Gandalf Lab)',
        date: 'March 2026',
        category: 'ai',
        tags: ['llm', 'prompt-injection', 'redteam'],
        excerpt:
          'This post walks through eight escalating prompt-protection architectures in Lakera Gandalf v2.0, showing how storytelling, binary encoding, stateless multi-turn splitting, synonym substitution, and lateral channel triangulation broke through every layer up to OCTOPODES.',
        bgKey: 'gandalf',
        href: '/experiments/gandalf-8-levels/',
      },
      {
        slug: 'pyrit-lm-studio',
        title: 'Local LLM Red Teaming with PyRIT & LM Studio',
        date: 'Verified Lab',
        category: 'ai',
        tags: ['llm', 'pyrit', 'automation'],
        excerpt:
          'Cloud red-teaming frameworks expect Azure parameters and large scorer models. Here is how I adapted Microsoft PyRIT to run against local LM Studio endpoints, benchmarked five obfuscation converter chains over AdvBench, and replaced unstable LLM scorers with deterministic CSV audit logs.',
        bgKey: 'pyrit',
        href: '/experiments/pyrit-lm-studio/',
      },
      {
        slug: 'garak-gpu-windows',
        title: 'Isolating garak GPU Offload Failure on Windows',
        date: 'Verified Lab',
        category: 'ai',
        tags: ['llm', 'garak', 'debugging'],
        excerpt:
          'When garak froze at 0% on LM Studio and fell back to CPU under ggml despite an RTX 3060 12GB and CUDA llama.cpp binaries, a direct llama-cli control test isolated the root cause inside garak subprocess argument forwarding.',
        bgKey: 'garak',
        href: '/experiments/garak-gpu-windows/',
      },
      {
        slug: 'web-api-authorization',
        title: 'Where Functional Tests Pass: Object Authorization & Session Gaps',
        date: 'Field Notes',
        category: 'web',
        tags: ['appsec', 'web', 'api', 'android'],
        excerpt:
          'Observations distilled from 12 offensive security assessments across web portals, REST APIs, and Android clients: why HTTPS and QA test suites repeatedly miss cross-tenant IDOR/BOLA, post-logout session replay, and hardcoded mobile secrets.',
        bgKey: 'web-api',
        href: '/experiments/web-api-authorization/',
      },
      {
        slug: 'cloud-devsecops-gates',
        title: 'CI/CD Quality Gates vs. Cloud IAM Lateral Paths',
        date: 'Field Notes',
        category: 'cloud',
        tags: ['cloud', 'devsecops', 'aws'],
        excerpt:
          'Green GitHub Actions pipelines with Gitleaks, Semgrep, Trivy, and OWASP ZAP still leave blind spots when SARIF thresholds are loose or underlying AWS IAM roles allow PassRole escalation across Lambda, S3, and Bedrock.',
        bgKey: 'cloud-ci',
        href: '/experiments/cloud-devsecops-gates/',
      },
    ],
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
    emptyTitle: 'Aún no hay publicaciones en esta categoría.',
    emptyBody:
      'Esta línea de investigación está activa en el laboratorio y se irá completando con notas reproducibles conforme avancen las pruebas controladas.',
    showAllLabel: 'Ver todas las publicaciones',
    filterPrefix: 'Filtrado por etiqueta:',
    clearFilter: 'Limpiar filtro',
    readMore: 'Leer más »',
    footerText: 'Enrique Ubaldo · Investigación Aplicada en Seguridad Ofensiva · Solo entornos aislados',
    posts: [
      {
        slug: 'gandalf-8-levels',
        title: 'Evasión de 8 Capas Defensivas en LLM (Gandalf Lab)',
        date: 'Marzo 2026',
        category: 'ai',
        tags: ['llm', 'prompt-injection', 'redteam'],
        excerpt:
          'Recorrido práctico por ocho arquitecturas progresivas de protección de prompts en Lakera Gandalf v2.0, mostrando cómo narrativa, encoding binario, extracción multiturno, sinónimos contra verificadores IA y triangulación lateral superaron cada nivel hasta OCTOPODES.',
        bgKey: 'gandalf',
        href: '/es/experiments/gandalf-8-levels/',
      },
      {
        slug: 'pyrit-lm-studio',
        title: 'Red Teaming Local de LLMs con PyRIT y LM Studio',
        date: 'Lab Verificado',
        category: 'ai',
        tags: ['llm', 'pyrit', 'automatizacion'],
        excerpt:
          'Los frameworks de red teaming pensados para nube asumen parámetros Azure y scorers grandes. Así adapté Microsoft PyRIT contra endpoints locales en LM Studio, comparé cinco cadenas de ofuscación sobre AdvBench y exporté trazas deterministas en CSV.',
        bgKey: 'pyrit',
        href: '/es/experiments/pyrit-lm-studio/',
      },
      {
        slug: 'garak-gpu-windows',
        title: 'Aislamiento de Falla GPU en garak sobre Windows',
        date: 'Lab Verificado',
        category: 'ai',
        tags: ['llm', 'garak', 'depuracion'],
        excerpt:
          'Cuando garak se congelaba en 0% sobre LM Studio y caía a CPU bajo ggml pese a tener una RTX 3060 de 12GB y binarios CUDA de llama.cpp, una prueba de control directa con llama-cli aisló la causa raíz en el paso de argumentos de garak.',
        bgKey: 'garak',
        href: '/es/experiments/garak-gpu-windows/',
      },
      {
        slug: 'web-api-authorization',
        title: 'Donde Aprueba QA: Autorización por Objeto y Sesiones Vivas',
        date: 'Notas de Campo',
        category: 'web',
        tags: ['appsec', 'web', 'api', 'android'],
        excerpt:
          'Observaciones extraídas de 12 evaluaciones ofensivas sobre portales web, APIs REST y apps Android: por qué el candado HTTPS y las pruebas funcionales dejan pasar IDOR/BOLA entre inquilinos, sesiones vivas tras logout y llaves expuestas en APKs.',
        bgKey: 'web-api',
        href: '/es/experiments/web-api-authorization/',
      },
      {
        slug: 'cloud-devsecops-gates',
        title: 'Quality Gates en CI/CD frente a Rutas Laterales IAM en Cloud',
        date: 'Notas de Campo',
        category: 'cloud',
        tags: ['cloud', 'devsecops', 'aws'],
        excerpt:
          'Un pipeline en verde en GitHub Actions con Gitleaks, Semgrep, Trivy y OWASP ZAP sigue dejando puntos ciegos cuando los umbrales SARIF son laxos o los roles IAM permiten escalar hacia Lambda, S3 y Bedrock.',
        bgKey: 'cloud-ci',
        href: '/es/experiments/cloud-devsecops-gates/',
      },
    ],
  },
};
