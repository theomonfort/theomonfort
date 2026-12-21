---
title: "Send code scanning alerts to agentic autofix via REST API"
date: "2026-12-16"
summary: "One API call can assign up to 25 code scanning alerts from a repository to a single agentic autofix session."
category: security
source: "https://blog.github.com/changelog/2026-12-16-assign-code-scanning-alerts-to-agentic-autofix-with-github-rest-api/"
---

- **How**: `POST /repos/{owner}/{repo}/code-scanning/agentic-autofixes` with an `alert_numbers` array. `202 Accepted` means the session is queued.
- **Requirements**: Write access, permission to manage code scanning alerts, and agentic autofix enabled. GHEC (including data residency) with Code Security or GHAS. Not on GHES.
- **Code Quality**: Not supported yet. You can assign findings to Copilot only in the UI, and the Code Quality findings REST API and MCP tools are read-only (as of 2026-12-21).

[Docs: Send code scanning alerts to agentic autofix](https://docs.github.com/enterprise-cloud@latest/rest/code-scanning/code-scanning#send-code-scanning-alerts-to-agentic-autofix)
