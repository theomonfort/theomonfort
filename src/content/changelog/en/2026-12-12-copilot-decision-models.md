---
title: "Decision models: instant yes/no and classification before running an agent"
date: "2026-12-12"
summary: "A dedicated model that answers a question from a fixed set of options, with probabilities. Route or classify work without spending a chat turn."
category: copilot
status: "Public preview"
source: "https://blog.github.com/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/"
demoLinks:
  - label: "Copilot SDK (decisions.ask)"
    url: "https://github.com/microsoft/copilot-sdk"
demo:
  - "Pipe an issue body into `copilot -p \"Classify this issue\" --decision choice --choice bug --choice feature --choice question` and show the answer and the probability of each option."
---

### What does it do?

Dedicated decision models, **`gpt-6-luna-decisions`** (the default on our account) and **`microsoft-decision-1-1`**, answer **questions with fixed answers** (yes/no, pick one, score) about a given context. They return **only the answer and its probabilities**, in a single fast pass.

### Use cases

- **Issue triage**: label new issues as bug, feature, or question and route them to the right queue.
- **Gate an expensive agent**: ask "does this PR touch authentication or permissions?" and run the security review agent only on yes.
- **Pre-filter a workflow**: decide in one request which docs a new changelog affects (up to 32 questions), then let an agent update only those.

### Availability

- **Public preview** on all Copilot plans. Built for scripts and workflows through Copilot CLI (`copilot -p --decision`) and the Copilot SDK. It **does not appear in model pickers**.
- The CLI needs the feature flag `COPILOT_CLI_ENABLED_FEATURE_FLAGS=DECISIONS_API`.
- No dedicated pricing is published as of 2026-12-14.

[Microsoft Decision 1 model in Foundry](https://commandline.microsoft.com/microsoft-decision-1-model-foundry/)
