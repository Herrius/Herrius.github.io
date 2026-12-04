# Enrique Ubaldo — Laboratorio de Seguridad Aplicada

Consultor de Seguridad Ofensiva enfocado en **Web/API AppSec**, **Cloud & DevSecOps (AWS/Azure)** y **Seguridad de IA/LLMs**.

Este sitio funciona como un cuaderno técnico abierto basado en **experimentos controlados**, no en tutoriales genéricos ni apuntes de examen. Cada nota parte de una pregunta operativa concreta, la pone a prueba en un laboratorio propio o entorno sintético y documenta qué funciona, qué falla y qué decisión técnica cambia en producción.

## Enfoque de investigación

1. **Hipótesis:** Una suposición habitual o punto ciego frecuente en equipos de desarrollo y seguridad.
2. **Laboratorio controlado:** Entorno reproducible mediante aplicaciones de prueba propias, modelos locales o configuraciones aisladas de nube y CI/CD.
3. **Evidencia y límites:** Observaciones reales, brechas de herramientas automáticas, falsos negativos y condiciones bajo las cuales la prueba deja de aplicar.
4. **Implicación práctica:** Qué control reduce realmente el riesgo y por qué las configuraciones por defecto suelen quedarse cortas.

## Verticales activas

- **Web & API AppSec:** Límites de autorización (IDOR/BOLA, BFLA), ciclo de vida de sesiones, lógica de negocio y validación manual frente a escáneres automáticos.
- **Cloud & DevSecOps:** Controles de seguridad en pipelines de GitHub Actions, permisos IAM en AWS/Azure y exposición en contenedores o infraestructura.
- **Seguridad de IA & LLMs:** *Prompt injection* multiturno, inyección indirecta en flujos RAG/herramientas, mínimo privilegio en MCP y evaluación con PyRIT/garak.

## Perfil técnico base

- Evaluaciones de seguridad ofensiva desde junio de 2025 sobre aplicaciones web, APIs, Android, infraestructura y entornos AWS (caja negra y caja gris bajo metodología OWASP, validación manual, PoCs reproducibles y retesting).
- Implementación de pipelines DevSecOps en GitHub Actions (Gitleaks, Semgrep, Trivy, OWASP ZAP, Veracode Pipeline Scan) y revisión de postura AWS en IAM, Lambda, S3, VPC, CloudFront y Bedrock.
- Certificaciones: **CAPen (con mérito)**, **CARTS**, **AzRTS**, **OCO-AI**, **CRTA**, **MCRTA**, **CNPen** y **CompTIA Security+**.

## Enlaces

- [Índice de Experimentos](experiments/index.md)
- [Método del Laboratorio y Reglas Éticas](methodology.md)
- [LinkedIn](https://www.linkedin.com/in/herrius)
- [GitHub](https://github.com/Herrius)
