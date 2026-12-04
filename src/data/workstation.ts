export type Locale = 'en' | 'es';

export type TrackKey = 'all' | 'web-api' | 'cloud-devsecops' | 'ai-llm' | 'system';

export interface ResearchNode {
  id: string;
  path: string;
  title: string;
  track: Exclude<TrackKey, 'all'>;
  trackLabel: string;
  status: string;
  environment: string;
  summary: string;
  hypothesisTitle: string;
  hypothesis: string;
  findingsTitle: string;
  findings: string[];
  command: string;
  href: string;
  actionLabel: string;
}

export interface WorkstationLocaleData {
  promptPrefix: string;
  featuredId: string;
  filters: Array<{ key: TrackKey; label: string }>;
  labels: {
    explorerHeading: string;
    domain: string;
    environment: string;
    status: string;
    path: string;
    commandLabel: string;
    indexHeading: string;
    indexAction: string;
    schematicHeading: string;
    summaryCol: string;
  };
  schematic: string;
  nodes: ResearchNode[];
}

export const workstationData: Record<Locale, WorkstationLocaleData> = {
  en: {
    promptPrefix: 'herrius@sec-lab:~/research',
    featuredId: 'featured-baseline',
    filters: [
      { key: 'all', label: 'All files' },
      { key: 'web-api', label: 'Web / API' },
      { key: 'cloud-devsecops', label: 'Cloud / DevSecOps' },
      { key: 'ai-llm', label: 'AI / LLM' },
    ],
    labels: {
      explorerHeading: 'Research filesystem',
      domain: 'Domain',
      environment: 'Environment',
      status: 'Status',
      path: 'File path',
      commandLabel: 'Inspection command',
      indexHeading: 'Research index',
      indexAction: 'Open',
      schematicHeading: 'Lab validation pipeline',
      summaryCol: 'Scope',
    },
    schematic: [
      '[01 Hypothesis] ---> [02 Isolated Lab] ---> [03 Manual + AI Probe]',
      '                          |                         |',
      '                          v                         v',
      '               [Synthetic / Local Target]   [Raw Logs & Limits]',
      '                                                    |',
      '                                                    v',
      '                                         [04 Production Control]',
    ].join('\n'),
    nodes: [
      {
        id: 'featured-baseline',
        path: 'featured/latest-lab-focus.md',
        title: 'AI/LLM Security & Automated Offensive Workflows',
        track: 'ai-llm',
        trackLabel: 'AI / LLM Security',
        status: 'Active focus',
        environment: 'Local LLMs, PyRIT, garak, LM Studio',
        summary:
          'Active research baseline evaluating how language models behave under multi-turn prompt injection, information leakage tests, and offensive workflow automation.',
        hypothesisTitle: 'Core research question',
        hypothesis:
          'Instruction-only guardrails inside system prompts fail under multi-turn reframing and indirect document inputs unless deterministic controls enforce data and privilege boundaries outside the model.',
        findingsTitle: 'Current scope and verified work',
        findings: [
          'Completed 8 levels of Gandalf (Lakera) prompt injection challenges, documenting multi-turn attempts, model behavior, and leakage patterns.',
          'Configured PyRIT and LM Studio against local models to compare transformed prompt payloads and export prompts, responses, and baseline results to CSV.',
          'Evaluating Model Context Protocol (MCP) tool-calling privilege boundaries and indirect injection surfaces in controlled local setups.',
        ],
        command: 'cat ~/research/featured/latest-lab-focus.md',
        href: '/experiments/',
        actionLabel: 'Open experiments index',
      },
      {
        id: 'web-api-track',
        path: 'tracks/web-api-appsec.md',
        title: 'Web & API AppSec',
        track: 'web-api',
        trackLabel: 'Web / API AppSec',
        status: 'Track ready',
        environment: 'Self-hosted web/API labs, OWASP WSTG, Burp Suite, Caido',
        summary:
          'Testing authorization boundaries, session invalidation gaps, and business logic flaws where functional tests and automated scanners miss abuse paths.',
        hypothesisTitle: 'Track focus',
        hypothesis:
          'Authenticated portals and APIs frequently pass functional and HTTPS checks while leaving object-level authorization (IDOR/BOLA), function-level access (BFLA), and session revocation exposed.',
        findingsTitle: 'Baseline experience and vectors',
        findings: [
          'Black-box and grey-box web and API assessments under OWASP methodology across 12 projects (>25 web assets and 47 IPs) since June 2025.',
          'Manual validation of authentication, session handling, SQLi, IDOR/BOLA, XSS, SSRF, and CORS with reproducible PoCs and retesting.',
          'Static and dynamic analysis of 3 Android applications covering exposed credentials and mobile-to-API trust boundaries.',
        ],
        command: 'cat ~/research/tracks/web-api-appsec.md',
        href: '/experiments/',
        actionLabel: 'Open experiments index',
      },
      {
        id: 'cloud-devsecops-track',
        path: 'tracks/cloud-devsecops.md',
        title: 'Cloud & DevSecOps (AWS / Azure)',
        track: 'cloud-devsecops',
        trackLabel: 'Cloud / DevSecOps',
        status: 'Track ready',
        environment: 'GitHub Actions, AWS CLI, CloudFox, Prowler, Azure',
        summary:
          'Investigating IAM privilege escalation paths, CI/CD quality gates, and posture gaps across serverless, storage, and container pipelines.',
        hypothesisTitle: 'Track focus',
        hypothesis:
          'Default CI/CD security checks and overly broad IAM policies create silent escalation and secret-exposure paths that look compliant on paper.',
        findingsTitle: 'Baseline experience and tooling',
        findings: [
          'Implemented DevSecOps pipelines in GitHub Actions integrating Gitleaks, Semgrep, Trivy, OWASP ZAP, and Veracode Pipeline Scan with quality gates and SARIF output.',
          'Assessed AWS security posture across 10+ services (IAM, Lambda, S3, VPC, CloudFront, and Bedrock) using CloudFox, Prowler, and AWS CLI.',
          'Trained 30 to 50 developers on remediation workflows and verified fixes during retest cycles.',
        ],
        command: 'cat ~/research/tracks/cloud-devsecops.md',
        href: '/experiments/',
        actionLabel: 'Open experiments index',
      },
      {
        id: 'ai-llm-track',
        path: 'tracks/ai-llm-security.md',
        title: 'AI & LLM Security',
        track: 'ai-llm',
        trackLabel: 'AI / LLM Security',
        status: 'Track ready',
        environment: 'PyRIT, garak, LM Studio, MCP sandboxes',
        summary:
          'Controlled adversarial probes measuring direct injection, indirect RAG poisoning, and tool-calling permission boundaries.',
        hypothesisTitle: 'Track focus',
        hypothesis:
          'Combining private data, untrusted external text, and broad tool permissions turns language assistants into high-impact lateral execution paths.',
        findingsTitle: 'Research lines under test',
        findings: [
          'Multi-turn prompt injection resilience across local open-weight models using structured transform pipelines.',
          'Indirect prompt injection through synthetic documents, web snippets, and retrieval pipelines.',
          'Least-privilege enforcement and human-in-the-loop checkpoints for MCP and agentic tool integrations.',
        ],
        command: 'cat ~/research/tracks/ai-llm-security.md',
        href: '/experiments/',
        actionLabel: 'Open experiments index',
      },
      {
        id: 'lab-method',
        path: 'protocol/methodology.md',
        title: 'Scientific Lab Protocol & Scope',
        track: 'system',
        trackLabel: 'Protocol',
        status: 'Standard v1',
        environment: 'Isolated self-built targets & local sandboxes only',
        summary:
          'Four-step verification protocol governing every experiment: hypothesis, controlled setup, raw evidence with limits, and operational takeaway.',
        hypothesisTitle: 'Why a strict lab protocol',
        hypothesis:
          'Showing raw test conditions, failed attempts, and tool blind spots produces stronger technical proof than polished checklists or unverified claims.',
        findingsTitle: 'Non-negotiable rules',
        findings: [
          'All tests run strictly against self-hosted demo apps, local LLMs, or dedicated lab accounts.',
          'Third-party production systems are never scanned, probed, or referenced without written authorization.',
          'Client engagements remain strictly anonymized and certification exam scenarios are never reproduced.',
        ],
        command: 'cat ~/research/protocol/methodology.md',
        href: '/methodology/',
        actionLabel: 'Read lab protocol',
      },
      {
        id: 'operator-profile',
        path: 'system/operator.json',
        title: 'Enrique Ubaldo: Operator Profile',
        track: 'system',
        trackLabel: 'Operator',
        status: 'Verified CV',
        environment: 'Remote / Peru (UTC-5)',
        summary:
          'Offensive Security Consultant since June 2025 combining Web/API, Android, AWS/Azure Cloud, DevSecOps, and AI/LLM security.',
        hypothesisTitle: 'Positioning',
        hypothesis:
          'Applied security work bridging manual offensive validation, CI/CD automation, and clear remediation guidance for engineering and security teams.',
        findingsTitle: 'Credentials and links',
        findings: [
          'AppSec & Web: CAPen (with merit), CNPen, CompTIA Security+.',
          'Cloud & Red Team: CARTS (AWS), AzRTS (Azure), CRTA, MCRTA.',
          'AI Security: OCO-AI (CyberWarFare Labs).',
          'Profiles: github.com/Herrius and linkedin.com/in/herrius.',
        ],
        command: 'jq . ~/research/system/operator.json',
        href: 'https://www.linkedin.com/in/herrius',
        actionLabel: 'Open LinkedIn profile',
      },
    ],
  },
  es: {
    promptPrefix: 'herrius@sec-lab:~/investigacion',
    featuredId: 'featured-baseline',
    filters: [
      { key: 'all', label: 'Todos' },
      { key: 'web-api', label: 'Web / API' },
      { key: 'cloud-devsecops', label: 'Cloud / DevSecOps' },
      { key: 'ai-llm', label: 'IA / LLM' },
    ],
    labels: {
      explorerHeading: 'Archivos de investigación',
      domain: 'Dominio',
      environment: 'Entorno',
      status: 'Estado',
      path: 'Ruta',
      commandLabel: 'Comando de lectura',
      indexHeading: 'Índice de investigación',
      indexAction: 'Abrir',
      schematicHeading: 'Circuito de validación',
      summaryCol: 'Alcance',
    },
    schematic: [
      '[01 Hipótesis] ---> [02 Lab Aislado] ---> [03 Prueba Manual + IA]',
      '                         |                         |',
      '                         v                         v',
      '             [Objetivo Sintético]        [Evidencia y Límites]',
      '                                                   |',
      '                                                   v',
      '                                        [04 Control en Producción]',
    ].join('\n'),
    nodes: [
      {
        id: 'featured-baseline',
        path: 'featured/latest-lab-focus.md',
        title: 'Seguridad de IA/LLMs y Flujos Ofensivos',
        track: 'ai-llm',
        trackLabel: 'Seguridad IA / LLM',
        status: 'Foco activo',
        environment: 'LLMs locales, PyRIT, garak, LM Studio',
        summary:
          'Línea base activa evaluando cómo responden los modelos de lenguaje ante inyección multiturno, filtración de información y automatización ofensiva.',
        hypothesisTitle: 'Pregunta principal de investigación',
        hypothesis:
          'Las reglas escritas dentro del system prompt ceden ante reformulaciones multiturno e inyección indirecta cuando no existen controles deterministas de acceso y privilegio fuera del modelo.',
        findingsTitle: 'Alcance actual y trabajo verificado',
        findings: [
          'Resolución de 8 niveles en Gandalf (Lakera), documentando intentos multiturno, comportamiento del modelo y patrones de fuga.',
          'Configuración de PyRIT y LM Studio contra modelos locales para comparar transformaciones de prompts y exportar resultados a CSV.',
          'Evaluación de fronteras de privilegio en integraciones Model Context Protocol (MCP) e inyección indirecta en entornos locales.',
        ],
        command: 'cat ~/investigacion/featured/latest-lab-focus.md',
        href: '/es/experiments/',
        actionLabel: 'Abrir índice de experimentos',
      },
      {
        id: 'web-api-track',
        path: 'tracks/web-api-appsec.md',
        title: 'Web & API AppSec',
        track: 'web-api',
        trackLabel: 'Web / API AppSec',
        status: 'Línea lista',
        environment: 'Apps demo propias, OWASP WSTG, Burp Suite, Caido',
        summary:
          'Pruebas sobre límites de autorización, expiración real de sesiones y fallos de lógica donde los tests funcionales y escáneres automáticos fallan.',
        hypothesisTitle: 'Foco de la línea',
        hypothesis:
          'Los portales y APIs suelen aprobar pruebas funcionales y HTTPS mientras dejan expuestas fallas de autorización por objeto (IDOR/BOLA), función (BFLA) y revocación de sesión.',
        findingsTitle: 'Experiencia base y vectores',
        findings: [
          'Evaluaciones caja negra y caja gris en web y APIs bajo metodología OWASP en 12 proyectos (>25 activos web y 47 IPs) desde junio de 2025.',
          'Validación manual de autenticación, sesiones, SQLi, IDOR/BOLA, XSS, SSRF y CORS con PoCs reproducibles y retesting.',
          'Análisis estático y dinámico de 3 aplicaciones Android detectando credenciales expuestas y fallos entre cliente móvil y API.',
        ],
        command: 'cat ~/investigacion/tracks/web-api-appsec.md',
        href: '/es/experiments/',
        actionLabel: 'Abrir índice de experimentos',
      },
      {
        id: 'cloud-devsecops-track',
        path: 'tracks/cloud-devsecops.md',
        title: 'Cloud & DevSecOps (AWS / Azure)',
        track: 'cloud-devsecops',
        trackLabel: 'Cloud / DevSecOps',
        status: 'Línea lista',
        environment: 'GitHub Actions, AWS CLI, CloudFox, Prowler, Azure',
        summary:
          'Análisis de rutas de escalada IAM, quality gates en CI/CD y brechas de postura en servicios serverless, almacenamiento y contenedores.',
        hypothesisTitle: 'Foco de la línea',
        hypothesis:
          'Los pipelines con controles por defecto y políticas IAM amplias mantienen rutas silenciosas de escalada y fuga de secretos que aparentan cumplimiento.',
        findingsTitle: 'Experiencia base y herramientas',
        findings: [
          'Implementación de pipelines DevSecOps en GitHub Actions con Gitleaks, Semgrep, Trivy, OWASP ZAP y Veracode Pipeline Scan (SARIF).',
          'Evaluación de postura AWS en más de 10 servicios (IAM, Lambda, S3, VPC, CloudFront y Bedrock) con CloudFox, Prowler y AWS CLI.',
          'Capacitación técnica a 30 a 50 desarrolladores en remediación y validación en ciclos de retesting.',
        ],
        command: 'cat ~/investigacion/tracks/cloud-devsecops.md',
        href: '/es/experiments/',
        actionLabel: 'Abrir índice de experimentos',
      },
      {
        id: 'ai-llm-track',
        path: 'tracks/ai-llm-security.md',
        title: 'Seguridad de IA & LLMs',
        track: 'ai-llm',
        trackLabel: 'Seguridad IA / LLM',
        status: 'Línea lista',
        environment: 'PyRIT, garak, LM Studio, sandboxes MCP',
        summary:
          'Sondas adversariales controladas para medir inyección directa, envenenamiento indirecto en RAG y permisos en agentes con herramientas.',
        hypothesisTitle: 'Foco de la línea',
        hypothesis:
          'Unir datos privados, texto externo no confiable y permisos amplios en herramientas convierte al asistente de IA en un vector directo de ejecución lateral.',
        findingsTitle: 'Líneas experimentales',
        findings: [
          'Resistencia a prompt injection multiturno sobre modelos locales con pipelines reproducibles de transformación.',
          'Inyección indirecta mediante documentos sintéticos, fragmentos web y flujos de recuperación.',
          'Controles de mínimo privilegio y aprobación humana en servidores MCP y agentes conectados.',
        ],
        command: 'cat ~/investigacion/tracks/ai-llm-security.md',
        href: '/es/experiments/',
        actionLabel: 'Abrir índice de experimentos',
      },
      {
        id: 'lab-method',
        path: 'protocol/methodology.md',
        title: 'Protocolo Científico del Laboratorio',
        track: 'system',
        trackLabel: 'Protocolo',
        status: 'Estándar v1',
        environment: 'Entornos aislados y objetivos sintéticos propios',
        summary:
          'Método en cuatro pasos para cada ensayo: hipótesis, montaje reproducible, evidencia cruda con límites e implicación operativa.',
        hypothesisTitle: 'Por qué este protocolo',
        hypothesis:
          'Publicar condiciones reales de prueba, intentos fallidos y puntos ciegos aporta evidencia técnica verificable más sólida que listas genéricas.',
        findingsTitle: 'Reglas no negociables',
        findings: [
          'Todas las pruebas corren únicamente sobre aplicaciones demo propias, modelos locales o cuentas de laboratorio.',
          'Nunca se escanean ni se toman como ejemplo sistemas reales de terceros sin autorización escrita.',
          'Los trabajos con clientes permanecen anonimizados y nunca se reproducen escenarios de examen.',
        ],
        command: 'cat ~/investigacion/protocol/methodology.md',
        href: '/es/methodology/',
        actionLabel: 'Leer protocolo completo',
      },
      {
        id: 'operator-profile',
        path: 'system/operator.json',
        title: 'Enrique Ubaldo: Perfil del Operador',
        track: 'system',
        trackLabel: 'Operador',
        status: 'CV verificado',
        environment: 'Remoto / Perú (UTC-5)',
        summary:
          'Consultor de Seguridad Ofensiva desde junio de 2025 uniendo Web/API, Android, Cloud AWS/Azure, DevSecOps y seguridad de IA/LLMs.',
        hypothesisTitle: 'Posicionamiento',
        hypothesis:
          'Trabajo técnico aplicado que conecta validación ofensiva manual, automatización en CI/CD y criterio de remediación claro para equipos de ingeniería.',
        findingsTitle: 'Credenciales y enlaces',
        findings: [
          'AppSec y Web: CAPen (con mérito), CNPen, CompTIA Security+.',
          'Cloud y Red Team: CARTS (AWS), AzRTS (Azure), CRTA, MCRTA.',
          'Seguridad IA: OCO-AI (CyberWarFare Labs).',
          'Perfiles: github.com/Herrius y linkedin.com/in/herrius.',
        ],
        command: 'jq . ~/investigacion/system/operator.json',
        href: 'https://www.linkedin.com/in/herrius',
        actionLabel: 'Abrir perfil de LinkedIn',
      },
    ],
  },
};
