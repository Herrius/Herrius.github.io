---
title: Quality Gates en CI/CD frente a Rutas Laterales IAM en Cloud
description: Combinación de controles DevSecOps en GitHub Actions y revisión multi-servicio en AWS.
sidebar:
  label: "Gates CI/CD y Cloud IAM"
  order: 5
---

Los escáneres automáticos en CI/CD y la revisión de postura cloud cubren capas distintas de fallo. Activar herramientas en el pipeline sin auditar las relaciones IAM en la nube deja intactas rutas de escalada lateral detrás de builds en verde.

## 1. Stack de Gates DevSecOps en GitHub Actions

En implementaciones productivas (acompañadas de capacitación técnica a equipos de 30 a 50 desarrolladores), la cobertura combina herramientas complementarias:

- **Detección de secretos:** Gitleaks
- **SAST:** Semgrep y Veracode Pipeline Scan (reporte SARIF + quality gates)
- **SCA y contenedores:** Trivy
- **DAST:** OWASP ZAP

## 2. Revisión de Postura Multi-Servicio en AWS

Evaluar **más de 10 servicios AWS** (IAM, Lambda, S3, VPC, CloudFront, Bedrock) mediante **CloudFox**, **Prowler** y **AWS CLI** detecta exposiciones invisibles desde el repositorio:

- Roles IAM sobre-privilegiados permitiendo `iam:PassRole` o rutas de `AssumeRole` no previstas
- Secretos expuestos en variables de entorno serverless o artefactos de build
- Brechas de cifrado, monitoreo o bloqueo de acceso público en almacenamiento y borde

## Implicación Práctica

Tratar los gates CI/CD y la postura IAM como un único ciclo de verificación: exigir umbrales SARIF en el pipeline y validar fronteras reales de privilegio y retesting directo en la nube.
