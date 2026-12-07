---
title: "Repository code coverage view"
date: "2026-12-04"
summary: "See default-branch coverage, its trend, and a target for each repository."
category: security
status: "Public preview"
source: "https://github.blog/changelog/2026-12-04-repository-code-coverage-view-is-now-in-public-preview/"
demoLinks:
  - label: "octodemo/tj-node-epl → Code coverage"
    url: "https://github.com/octodemo/tj-node-epl/security/quality/code-coverage"
  - label: "Docs → Viewing code coverage for your repository"
    url: "https://docs.github.com/en/enterprise-cloud@latest/code-security/how-tos/maintain-quality-code/view-repository-coverage"
demo:
  - "Open the Security and quality tab → Code quality → Standard findings, then click View insights on the Code coverage card. Show current coverage, the trend chart (14/30/90 days), and the target set from the gear icon."
---

### Key takeaways

- **What's new**: Until now coverage was shown per pull request only. Now you see default-branch coverage and its trend per repository.
- **Calculation**: Lines executed by tests ÷ executable lines. Multiple reports are merged and overlapping lines count once.
- **Prerequisites**: Enable Code Quality and upload Cobertura XML reports from the default branch.
- **History**: Updated once a day from the latest default-branch reports, so upload from main regularly to get a meaningful chart.
- **Target**: Display only, it never blocks merges. Use ruleset thresholds to block.
- **Availability**: GHEC (including data residency) and Team. Not on GHES.
