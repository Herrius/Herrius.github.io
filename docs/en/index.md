# Enrique Ubaldo — Applied Security Lab

Offensive Security Consultant focused on **Web/API AppSec**, **Cloud & DevSecOps (AWS/Azure)**, and **AI/LLM Security**.

This site is an open technical notebook structured around **controlled experiments** rather than tutorials or certification study notes. Every entry starts from a concrete operational question, tests it in an isolated lab or synthetic environment, and documents what actually holds up, what fails, and what decision it changes in production.

## Research Approach

1. **Hypothesis:** A realistic assumption or blind spot common in engineering and security teams.
2. **Controlled Lab:** Reproducible setup using self-hosted test applications, local models, or isolated cloud/CI-CD configurations.
3. **Evidence & Limits:** Raw observations, tooling gaps, false negatives/positives, and conditions where the test stops applying.
4. **Practical Takeaway:** What control actually reduces risk and why automated defaults often miss it.

## Focus Areas

- **Web & API AppSec:** Authorization boundaries (IDOR/BOLA, BFLA), session lifecycle, business logic, and manual validation vs. automated scanners.
- **Cloud & DevSecOps:** CI/CD security gates in GitHub Actions, IAM privilege boundaries in AWS/Azure, and container/IaC exposure.
- **AI & LLM Security:** Multi-turn prompt injection, indirect injection in RAG/tool-calling flows, MCP privilege boundaries, and security testing with PyRIT/garak.

## Background Snapshot

- Offensive security assessments since June 2025 across web applications, APIs, Android apps, infrastructure, and AWS environments (black-box and grey-box under OWASP methodology, manual verification, reproducible PoCs, and retesting).
- Hands-on DevSecOps pipeline implementation in GitHub Actions (Gitleaks, Semgrep, Trivy, OWASP ZAP, Veracode Pipeline Scan) and AWS posture reviews across IAM, Lambda, S3, VPC, CloudFront, and Bedrock.
- Credentials: **CAPen (with merit)**, **CARTS**, **AzRTS**, **OCO-AI**, **CRTA**, **MCRTA**, **CNPen**, and **CompTIA Security+**.

## Links

- [Experiments Index](experiments/index.md)
- [Lab Method & Disclosure Rules](methodology.md)
- [LinkedIn](https://www.linkedin.com/in/herrius)
- [GitHub](https://github.com/Herrius)
