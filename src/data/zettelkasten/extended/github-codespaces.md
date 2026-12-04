---
title: "GitHub Codespaces"
group: "develop"
tags: ["codespaces", "cloud-ide", "containers", "sandbox", "environments"]
aliases: ["Codespaces"]
---

**GitHub Codespaces** provides instant, cloud-hosted Docker development environments on [[GitHub]] (`1 session = 1 codespace`), giving every contributor and AI agent an identical, disposable sandbox.

## Connection Methods & Residency

- **Three Ways to Connect**: Open directly in the browser from `github.com`, attach remotely from [[Copilot in VS Code]], or SSH from the terminal with `gh codespace ssh` alongside [[Copilot CLI]].
- **Data Residency GA**: Generally available for GitHub Enterprise Cloud with data residency (`2026-04-01`), including regional availability in Japan (`2026-03-19`).
- **Safe AI Experimentation**: Standardizes environments via [[Dev Containers & Machine Sizes]], complements [[Local & Cloud Sandboxes]], and eliminates local setup drift.

## Security Model

- **Isolated by Default**: Every start creates a fresh VM with the latest security updates on GitHub-managed Azure, blocks inbound connections, and issues an auto-expiring GitHub token scoped to the source repository by default.
- **Outbound Stays Open**: Terminal tools (`curl`, `npm`, `pip`) reach the internet directly. Routing Copilot through a corporate proxy (e.g. Zscaler) is a setting users can change, not an enforced control.
- **Ports & IP Allow Lists**: Forwarded ports are private (GitHub sign-in) by default and organizations can forbid public ports. Codespaces use dynamic IPs, so enabling an organization IP allow list makes Codespaces unusable for that organization's repositories.
