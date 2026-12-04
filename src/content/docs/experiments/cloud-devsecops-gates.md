---
title: CI/CD Quality Gates vs. Cloud IAM Lateral Paths
description: Combining GitHub Actions DevSecOps gates with multi-service AWS posture reviews.
sidebar:
  label: "Cloud & DevSecOps Gates"
  order: 5
---

Automated pipeline checks and cloud posture reviews address different failure layers. Deploying scanners in CI/CD without inspecting cloud IAM relationships leaves lateral escalation paths intact behind green builds.

## 1. GitHub Actions DevSecOps Pipeline Stack

In production DevSecOps rollouts (paired with developer training across teams of 30 to 50 engineers), coverage relies on complementary tools rather than a single scanner:

- **Secrets detection:** Gitleaks
- **SAST:** Semgrep and Veracode Pipeline Scan (SARIF output + quality gates)
- **SCA & Containers:** Trivy
- **DAST:** OWASP ZAP

## 2. AWS Multi-Service Posture Review

Evaluating **10+ AWS services** (IAM, Lambda, S3, VPC, CloudFront, Bedrock) with **CloudFox**, **Prowler**, and **AWS CLI** routinely exposes gaps invisible to repository-only scans:

- Over-scoped IAM roles enabling `iam:PassRole` or unintended `AssumeRole` paths
- Exposed secrets in serverless environment variables or build artifacts
- Missing encryption, logging, or public-access blocks across storage and edge services

## Practical Takeaway

Treat CI/CD quality gates and cloud IAM posture as a single feedback loop: enforce SARIF thresholds in pipelines while validating real privilege boundaries and retesting remediations directly in the cloud environment.
