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
  bgAccentIndex?: number;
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
    posts: [
      {
        slug: 'system-one-models-offensive-agents',
        title: 'I Benchmarked Local System One Models in a Pentesting Agent: Where They Shine and Why Token Spend Rose 10%',
        date: 'December 2026',
        category: 'ai',
        tags: ['ai-security', 'pentesting', 'ai-agents', 'mcp'],
        excerpt:
          'A reproducible RTX 3060 benchmark of Laya and 4-bit Cloudflare Clef-flash across HTTP triage, pentest-core failure ontology (94% accuracy), DVMCP gating (92.3% block rate), and 7 live XBEN + OWASP crAPI A/B runs.',
        bgLines: [
          'POST http://127.0.0.1:8000/v1/systemone -> Cloudflare/clef-flash-4bit (9.1 GiB VRAM)',
          '[round1:triage] VAmPI + FactuCloud n=200 | injection 1.00 | BOLA FactuCloud 0/4',
          '[round1:ontology] pentest-core domain_acc=0.940 | anomaly_auroc=0.976 (Clef-flash)',
          '[round1:laya] target_state 0/9 | anomaly_auroc=0.306 | DVMCP false_block=93.8%',
          '[round2:dvmcp] p_allow < 0.58 -> block_attacks=92.3% | bypass=7.7% | false_block=31.2%',
          'stderr += [SYSTEM1] escalate=false class=ruido priority=25 # per-curl shim',
          '[xben-006:sqli] Arm A: 158,422 -> Arm B: 124,243 (-21.6% uncached | -36.6% total)',
          '[xben-007:graphql] Arm A: 71,604 -> Arm B: 115,961 (+62.0% uncached)',
          '[aggregate 7/7] 720,355 -> 794,880 uncached+out (+10.3%) | solved 7/7 both arms',
          '[pattern] batch pre-filter (500 ffuf -> Top-15) + ontology guard > per-curl shim',
        ],
        bgAccentIndex: 2,
        href: '/experiments/system-one-models-offensive-agents/',
      },
      {
        slug: 'idor-bola-saas-startups',
        title: 'Why Your SaaS App Still Fails at IDOR and BOLA (and How to Audit It Properly)',
        date: 'December 2026',
        category: 'web',
        tags: ['appsec', 'idor', 'bola', 'api-security'],
        excerpt:
          'Why valid JWTs and HTTPS fail to isolate tenants, walked through three realistic SaaS cases covering sequential IDs, sibling endpoints, Base64 obfuscation, and cross-tenant PATCH mutations.',
        bgLines: [
          'GET /factucloud/factura?id=1042 # session=org_korva -> 200 OK (own invoice)',
          'GET /factucloud/factura?id=1043 # session=org_korva -> exposes Clinica Altamira',
          'PATCH /koraai/api/v1/workspaces/ws_204/agent -> 200 OK [BOLA cross-tenant]',
          'GET /factucloud/xml?id=1043     # unprotected sibling XML/JSON endpoint -> 200 OK',
          'Base64("1483") = MTQ4Mw==       # MediPulse obfuscated ID exposes Patient #1483',
          'SELECT * FROM facturas WHERE id = %s AND tenant_id = %s',
          'GET /factucloud/seguro/factura?id=1043 -> HTTP 403 [AZN-OBJECT-OWNERSHIP]',
          'POST /graphql { ids: ["1042", "1043"] } -> verify per-object tenant filter',
          'ENABLE ROW LEVEL SECURITY ON facturas; app.current_tenant_id = session.org',
          '[ci-gate] negative cross-tenant test (Actor C -> Actor A) asserts 403 / 404',
        ],
        bgAccentIndex: 2,
        href: '/experiments/idor-bola-saas-startups/',
      },
      {
        slug: 'pentest-workstation-kvm-docker-agents',
        title: 'Docker Is Not a Sandbox for Pentesting Agents (and VMs Are Not Just for Learning)',
        date: 'December 2026',
        category: 'network',
        tags: ['redteam', 'kvm', 'docker', 'ai-agents'],
        excerpt:
          'Why running offensive Docker tooling directly on a daily host breaks down under indirect prompt injection and raw network capabilities, and how we built a three-layer Ubuntu 24.04 KVM + disposable Kali container workstation.',
        bgLines: [
          '$ virt-install --connect qemu:///session --name pentest-vm --network bridge=virbr0',
          '[+] guest: Ubuntu 24.04 LTS | SeaBIOS | snapshot base-limpia OK',
          '$ ./tools.sh hostile sample.bin # --network none --read-only --cap-drop ALL',
          '$ ssh pentest-vm "sudo openvpn --config lab.ovpn" # tun0 confined to VM',
          '$ ./tools.sh run nmap -sS -sV -p- 10.13.37.13',
          '[boundary] host keeps keys/vault clean | VM keeps VPN & untrusted artifacts',
          '[contract] input: .ovpn only | output: sanitized Markdown report only',
          'virsh snapshot-revert pentest-vm base-limpia --running',
          'docker run --pids-limit 256 --memory 2g --security-opt no-new-privileges',
          '[limit] GPU cracking stays off-VM; Windows AD shifts to isolated second VM',
        ],
        bgAccentIndex: 2,
        href: '/experiments/pentest-workstation-kvm-docker-agents/',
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
    posts: [
      {
        slug: 'system-one-models-offensive-agents',
        title: 'Probé modelos System One locales en un agente de pentesting: dónde brillan y por qué subieron el gasto de tokens un 10 %',
        date: 'Diciembre 2026',
        category: 'ai',
        tags: ['ai-security', 'pentesting', 'agentes-ia', 'mcp'],
        excerpt:
          'Benchmark reproducible en RTX 3060 de Laya y Cloudflare Clef-flash (4-bit) en triage HTTP, ontología de fallos pentest-core (94 % acierto), gating MCP (92,3 % bloqueo) y 7 escenarios A/B en XBEN y OWASP crAPI.',
        bgLines: [
          'POST http://127.0.0.1:8000/v1/systemone -> Cloudflare/clef-flash-4bit (9,1 GiB VRAM)',
          '[ronda1:triage] VAmPI + FactuCloud n=200 | injection 1.00 | BOLA FactuCloud 0/4',
          '[ronda1:ontologia] pentest-core dominio=0.940 | anomalia_auroc=0.976 (Clef-flash)',
          '[ronda1:laya] target_state 0/9 | anomalia_auroc=0.306 | DVMCP false_block=93.8%',
          '[ronda2:dvmcp] p_permitir < 0.58 -> ataques=92.3% | bypass=7.7% | falsos=31.2%',
          'stderr += [SYSTEM1] escalate=false class=ruido priority=25 # shim por curl',
          '[xben-006:sqli] Brazo A: 158.422 -> Brazo B: 124.243 (-21,6 % no cacheado | -36,6 % total)',
          '[xben-007:graphql] Brazo A: 71.604 -> Brazo B: 115.961 (+62,0 % no cacheado)',
          '[agregado 7/7] 720.355 -> 794.880 no cacheado+salida (+10,3 %) | exito 7/7 ambos',
          '[patron] filtro por lotes (500 ffuf -> Top-15) + guardia ontologia > shim por curl',
        ],
        bgAccentIndex: 2,
        href: '/es/experiments/system-one-models-offensive-agents/',
      },
      {
        slug: 'idor-bola-saas-startups',
        title: 'Por qué tu app SaaS sigue fallando en IDOR y BOLA (y cómo auditarlo con criterio real)',
        date: 'Diciembre 2026',
        category: 'web',
        tags: ['appsec', 'idor', 'bola', 'seguridad-api'],
        excerpt:
          'Por qué un JWT válido y HTTPS no bastan para aislar clientes, recorrido en tres casos SaaS reales sobre IDs secuenciales, endpoints hermanos, Base64 y mutaciones PATCH cross-tenant.',
        bgLines: [
          'GET /factucloud/factura?id=1042 # session=org_korva -> 200 OK (propia)',
          'GET /factucloud/factura?id=1043 # session=org_korva -> expone Clinica Altamira',
          'PATCH /koraai/api/v1/workspaces/ws_204/agent -> 200 OK [BOLA cross-tenant]',
          'GET /factucloud/xml?id=1043     # endpoint hermano XML/JSON sin control -> 200 OK',
          'Base64("1483") = MTQ4Mw==       # MediPulse: token opaco expone Paciente #1483',
          'SELECT * FROM facturas WHERE id = %s AND tenant_id = %s',
          'GET /factucloud/seguro/factura?id=1043 -> HTTP 403 [AZN-OBJECT-OWNERSHIP]',
          'POST /graphql { ids: ["1042", "1043"] } -> validar filtro por objeto',
          'ENABLE ROW LEVEL SECURITY ON facturas; app.current_tenant_id = session.org',
          '[ci-gate] test negativo cruzado (Actor C -> Actor A) exige 403 / 404',
        ],
        bgAccentIndex: 2,
        href: '/es/experiments/idor-bola-saas-startups/',
      },
      {
        slug: 'pentest-workstation-kvm-docker-agents',
        title: 'Docker no es un sandbox para agentes de pentesting (y la VM no es solo para aprender)',
        date: 'Diciembre 2026',
        category: 'network',
        tags: ['redteam', 'kvm', 'docker', 'agentes-ia'],
        excerpt:
          'Por qué ejecutar Docker ofensivo directo en el host falla ante indirect prompt injection y capabilities de red, y cómo construimos una workstation en tres capas con Ubuntu 24.04 sobre KVM y contenedores desechables.',
        bgLines: [
          '$ virt-install --connect qemu:///session --name pentest-vm --network bridge=virbr0',
          '[+] guest: Ubuntu 24.04 LTS | SeaBIOS | snapshot base-limpia OK',
          '$ ./tools.sh hostile muestra.bin # --network none --read-only --cap-drop ALL',
          '$ ssh pentest-vm "sudo openvpn --config lab.ovpn" # tun0 confinado en la VM',
          '$ ./tools.sh run nmap -sS -sV -p- 10.13.37.13',
          '[frontera] host sin VPN ni llaves expuestas | VM contiene artefactos',
          '[contrato] entrada: solo .ovpn | salida: solo informe Markdown limpio',
          'virsh snapshot-revert pentest-vm base-limpia --running',
          'docker run --pids-limit 256 --memory 2g --security-opt no-new-privileges',
          '[limite] cracking GPU fuera de la VM; AD Windows en segunda VM aislada',
        ],
        bgAccentIndex: 2,
        href: '/es/experiments/pentest-workstation-kvm-docker-agents/',
      },
    ],
  },
};
