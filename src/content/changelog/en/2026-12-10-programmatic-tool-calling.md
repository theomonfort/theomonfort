---
title: "Programmatic tool calling in GitHub Copilot"
date: "2026-12-10"
summary: "Instead of a model round trip after every tool call, Copilot can run a short program that chains the calls and returns only the final result."
category: copilot
status: "Public preview"
source: "https://blog.github.com/changelog/2026-12-10-programmatic-tool-calling-in-github-copilot/"
demo:
  - "Turn it on in Copilot CLI with /settings programmaticToolCalling on, then restart the CLI."
  - "Ask for a multi-step task over many items, for example: list the open issues in this repository, read the labels on each one, and give me only the ones without a label."
  - "Show the run_program call in the session: one program chains the calls and only the final list comes back to the model."
---

### Key takeaways

- **What changes**: The session model writes a short JavaScript program, and Copilot runs it through the `run_program` tool. The program chains dependent calls, loops over items, and filters large outputs. Only the final result goes back to the model.
- **Why it matters**: Fewer model round trips mean faster multi-step tasks, less noise in the context window, and fewer tokens spent on predictable workflows.
- **Safety**: Programs run locally in a restricted JavaScript environment with no direct access to the filesystem, network, or shell outside Copilot's existing tools. Every tool call still goes through the normal permission prompts, hooks, and sandbox settings.
- **Availability**: Public preview for all Copilot plans, off by default. On Copilot Business and Enterprise, access follows your organization's existing Copilot policies.

### How to opt in

| Client | Setting |
| --- | --- |
| Copilot CLI (v1.0.123+) | `/settings programmaticToolCalling on`, then restart |
| Copilot app (v1.7.0+) | **Settings → Experimental → Programmatic tool calling** (new sessions) |
| VS Code (v1.150.0+) | `chat.copilot.programmaticToolCalling.enabled` |
| Copilot SDK (v2.0.11+) | `tools.programmaticToolCalling.enabled: true` in session options |

[Copilot SDK documentation](https://github.com/microsoft/copilot-sdk)
