---
title: "Decision models: one-shot yes/no, choice, and score answers in Copilot CLI and SDK"
date: "2026-12-12"
summary: "Route or classify work before running an agent, without spending a chat turn. Each answer comes with probabilities, so scripts can branch on a threshold."
category: copilot
status: "Public preview"
source: "https://blog.github.com/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/"
demoLinks:
  - label: "Copilot SDK (decisions.ask)"
    url: "https://github.com/microsoft/copilot-sdk"
demo:
  - "In a terminal, set `export COPILOT_CLI_ENABLED_FEATURE_FLAGS=DECISIONS_API`, pipe an issue body into `copilot -p \"Classify this issue\" --decision choice --choice bug --choice feature --choice question --output-format json`, and show answer.value and the probabilities for each option in the returned JSON."
---

### What is a decision model?

It is **not a chat model** like Sol or Astra. You give it context (an issue body, a diff, an email) and **questions with fixed answers**, and it returns only the answer and **a probability for each option**. It does not generate prose, call tools, or run an agent loop.

- **Question kinds**: yes/no (boolean), pick one option (choice), rating (score, SDK only)
- **Models**: `gpt-6-luna-decisions`, `microsoft-decision-1-1`, and others. Use `models.list` in the SDK to see the list and the default. On our test account the default was `gpt-6-luna-decisions` (as of 2026-12-14).
- **How to think about it**: use a decision model to **pick the next step**, and a regular model or agent to **do the work**.

### Example 1: Classify an issue (CLI)

```sh
export COPILOT_CLI_ENABLED_FEATURE_FLAGS=DECISIONS_API

gh issue view 42 --json title,body --jq '.title + "\n" + .body' \
  | copilot -p "Classify this issue" \
      --decision choice --choice bug --choice feature --choice question \
      --output-format json
```

```json
{"type":"decision.result","model":"gpt-6-luna-decisions",
 "answer":{"kind":"choice","value":"bug","confidence":1,"tied":false,
   "probabilities":[{"value":"bug","probability":1},{"value":"feature","probability":0},{"value":"question","probability":0}]}}
```

Piped standard input becomes the context. Use `value` as the label, and send anything with low `confidence` or `tied: true` to a human.

### Example 2: Gate an expensive agent (CLI)

```sh
answer=$(gh pr diff 123 | copilot -p "Does this diff change authentication or permissions?" --decision boolean)

if [ "$answer" = "yes" ]; then
  copilot -p "Review PR #123 for security regressions" --allow-all-tools
fi
```

Text output is just `yes` or `no`, so the shell can branch on it directly. Unrelated PRs never trigger the heavy review.

### Example 3: Up to 32 questions over one context (SDK)

```ts
import { CopilotClient } from "@microsoft/copilot-sdk";

const client = new CopilotClient({ mode: "coding-agent" });
await client.start();

const { answers } = await client.rpc.decisions.ask({
  context: { kind: "text", text: changelogEntry },
  questions: [
    { name: "cli", kind: "boolean", instructions: "Does this change affect the Copilot CLI playbook entry?" },
    { name: "security", kind: "boolean", instructions: "Does this change affect the secret scanning playbook entry?" },
    { name: "impact", kind: "score", instructions: "How much does this change matter to enterprise admins?",
      levels: [{ label: "Low" }, { label: "Medium" }, { label: "High" }] },
  ],
});
await client.stop();
```

A good fit for a **pre-filter**: ask once which playbook entries a new changelog affects, then let an agent update only the flagged entries.

### Availability and caveats

- **Who**: **public preview** on all Copilot plans, for programmatic and headless use only. Decision models **do not appear in interactive model pickers**. In the Copilot app, call them through the CLI from a terminal, a skill, or an automation.
- **CLI needs a feature flag**: `COPILOT_CLI_ENABLED_FEATURE_FLAGS=DECISIONS_API`. The CLI supports boolean and choice; use the SDK for score.
- **Pricing**: no dedicated pricing is published as of 2026-12-14. The SDK reports token usage per request.
- **Probabilities are routing signals**, not a guarantee of correctness. Keep a human check for consequential decisions.
