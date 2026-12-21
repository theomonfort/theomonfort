---
title: "MCP Apps in the Copilot app"
date: "2026-12-16"
summary: "MCP server tools can now return interactive UI in the conversation, such as charts, dashboards, and forms, not just text or JSON."
category: copilot
status: "Public preview"
source: "https://github.blog/changelog/2026-12-16-mcp-apps-in-ghcp-app-public-preview/"
demoLinks:
  - label: "Docs → Using MCP Apps in the Copilot app"
    url: "https://docs.github.com/en/copilot/how-tos/github-copilot-app/customize-github-copilot-app#using-mcp-apps"
  - label: "Excalidraw MCP server (remote, no account)"
    url: "https://github.com/excalidraw/excalidraw-mcp#remote-recommended"
demo:
  - "In the Copilot app, open Customize → MCP, add the custom server https://mcp.excalidraw.com/mcp, then open a new session."
  - "Ask: Use Excalidraw to draw the architecture of a GitHub flow: developer → PR → GitHub Actions (tests + Code Scanning) → Copilot review → merge → deployment. The diagram draws live in the conversation."
  - "Pin it with Open in side panel and edit it by hand. Then ask: Add Secret Scanning with push protection before the PR. The same diagram updates."
---

### Key takeaways

- **Before**: MCP tool results were only text or JSON. Copilot summarized them in prose, and to see a chart or dashboard you had to open the tool in another tab.
- **Now**: when a tool returns an **MCP App**, an interactive UI appears in the conversation. You can explore a chart, inspect a dashboard, or fill out a form. Pin it with **Open in side panel** to keep it visible while you keep chatting.
- **Why it matters**: results that read poorly as text (latency over time, architecture diagrams) can be seen and used directly. You stay in one place instead of switching tools, and structured inputs like forms and dropdowns leave less room for error than free text.
- **Examples**: the GitHub MCP server returns an editable PR view when creating a pull request (title, branches, reviewers). Excalidraw gives you an architecture diagram and Datadog a latency chart, right in the conversation.
- **Open standard**: MCP Apps is an extension of the MCP protocol, not a Copilot-only format. A server builds its UI once and it works in any compatible client.
- **Setup**: nothing extra. The view appears when a connected server returns an MCP App and the **MCP Apps** setting (Settings → Experimental → Sessions) is on. Tools without one work as before.

[Playbook: MCP Server (slide 8)](https://theomonfort.github.io/theomonfort/en/playbook/mcp/?present=1&slide=8)
