---
title: "List Code Quality findings with GitHub MCP"
date: "2026-12-17"
summary: "Agents can now list open or dismissed Code Quality findings without knowing the finding numbers."
category: security
source: "https://blog.github.com/changelog/2026-12-17-list-github-code-quality-findings-with-the-github-mcp-server/"
---

Enable the `code_quality` toolset to use `list_code_quality_findings` for the list and `get_code_quality_finding` for details. Requires a repository with Code Quality enabled and permission to view its findings.

### Security features GitHub MCP already supports

- **Code scanning** (`code_security`): list, view, dismiss, or reopen alerts.
- **Secret scanning** (`secret_protection`): list, view, resolve, or reopen alerts. The remote server also supports [on-demand secret scanning](https://docs.github.com/en/code-security/how-tos/use-ghas-with-ai-coding-agents/scan-for-secrets-with-github-mcp-server).
- **Dependabot** (`dependabot`): list, view, dismiss, or reopen alerts.

[GitHub MCP tool reference](https://github.com/github/github-mcp-server#tools)
