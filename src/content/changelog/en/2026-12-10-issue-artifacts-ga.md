---
title: "Issue artifacts are generally available"
date: "2026-12-10"
summary: "Attach plans, research, links, and HTML mockups directly to an issue, so agents and teammates share the same context."
category: issues
status: "Generally available"
source: "https://blog.github.com/changelog/2026-12-10-issue-artifacts-ga/"
demoLinks:
  - label: "theomonfort/virtual-universe-26#1 (3 artifacts)"
    url: "https://github.com/theomonfort/virtual-universe-26/issues/1"
  - label: "Docs → Using artifacts with issues"
    url: "https://docs.github.com/issues/tracking-your-work-with-issues/using-issues/using-artifacts-with-issues"
demo:
  - "Open the example issue and show its artifacts, including full-screen mode."
  - "In the Copilot app, work on an issue and ask for a plan or an HTML mockup. Show that the artifact is attached to the issue automatically."
  - "From a terminal, run gh issue artifact list 1 -R theomonfort/virtual-universe-26."
---

### Key takeaways

- **What it is**: A place on the issue for agent outputs and other context, such as plans, research, links, and visualizations. Coding agents get richer context and the team keeps a durable record.
- **New at GA**: Full-screen view, creating and editing HTML artifacts in the Copilot app, and creating an issue from a Slack thread with the thread attached as an artifact (Teams coming soon).
- **Three ways to create one**: The **Add artifact** button on GitHub.com, a Copilot app session working on the issue, or `gh issue artifact` for other agents and tools.
- **Availability**: GitHub Free, Team, and Enterprise Cloud on GitHub.com. GHES support is coming in 3.25, and GHEC with data residency is planned for early 2027.
