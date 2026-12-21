---
title: "Weekly scheduled AI scans for repositories"
date: "2026-12-16"
summary: "Schedule AI Scan to run weekly on the default branch."
category: security
status: "Public preview"
source: "https://github.blog/changelog/2026-12-16-code-scanning-automatic-triggers-for-full-repo-ai-scans-public-preview/"
---

### Key takeaways

- **Setup**: Once AI Scan for repositories is enabled, repository administrators and security managers can turn on **Weekly scan** in repository settings. The [REST API](https://docs.github.com/rest/code-scanning/code-scanning?apiVersion=2026-03-10#update-ai-scan-enablement-for-a-repository) also supports this through `scheduled_repository_scan`.
- **Timing**: The first scan may not run immediately. After it completes, scans recur at the same day and time each week. On-demand scans don’t change the schedule, but a weekly run is skipped if an on-demand scan is already running.
- **Availability and cost**: The public preview is available on GitHub Team and GitHub Enterprise Cloud, not GitHub Enterprise Server. Both scheduled and on-demand runs consume Code Security AI credits and GitHub Actions minutes on GitHub-hosted runners.
