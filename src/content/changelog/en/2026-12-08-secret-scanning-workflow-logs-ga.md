---
title: "Secret scanning for Actions workflow logs is generally available"
date: "2026-12-08"
summary: "Secret scanning now creates alerts for supported provider secrets left visible in GitHub Actions workflow logs, on top of Actions masking."
category: security
status: "Generally available"
source: "https://blog.github.com/changelog/2026-12-08-secret-scanning-alerts-for-github-actions-workflow-logs/"
---

### Key takeaways

- **What it does**: When a workflow run completes, secret scanning checks its logs for supported provider patterns and creates alerts in the repository. Filter with `location:actions-logs` to find them.
- **Masking vs alerts**: Actions already masks job secrets, `GITHUB_TOKEN`, `add-mask` values, and recognized formats such as GitHub PATs and npm tokens. Masked values don't create alerts; supported secrets that stay visible can.
- **After an alert**: The alert doesn't remove the credential from the log. Rotate it and check other runs of the same workflow.
- **Limits**: Only runs completed after enablement are scanned. Generic, custom, and AI-detected patterns are excluded. Private and internal repositories get up to 10 alerts per secret type per workflow (closed alerts count).
- **Enablement**: GHEC with Secret Protection or GitHub Advanced Security. An enterprise owner sets **Policies → Advanced Security → Secret scanning for Actions workflow logs** to **Enabled** for all repositories. Off by default; free public-repo scanning doesn't include it.

[Docs: Secrets detected in GitHub Actions workflow logs](https://docs.github.com/enterprise-cloud@latest/code-security/concepts/secret-security/secret-scanning#secrets-detected-in-github-actions-workflow-logs) / [Playbook: Secret scanning (slide 3)](https://theomonfort.github.io/theomonfort/en/playbook/secret-scanning/?present=1&slide=3)
