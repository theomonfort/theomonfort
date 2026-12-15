---
title: Harness Engineering
titleEn: Harness Engineering
summary: Set up the context, tools, guardrails, and checks that help AI agents complete tasks safely and effectively.
icon: /theomonfort/icons/harness-engineering.png
color: green
accent:
  text: text-gb-green
  border: border-gb-green
  glow: hover:shadow-neon-green
  shadow: shadow-neon-green
  hex: "#86efac"
order: 3.5
category: plan
related: ['agentic-workflow', 'agent-skills', 'mcp']
links:
  - group: 🛡️ Harness examples
    label: Ultralight — multi-agent orchestration
    url: https://burkeholland.github.io/ultralight/#install
  - group: 🛡️ Harness examples
    label: AI Hero — agent-friendly engineering
    url: https://www.aihero.dev/
  - group: 🛡️ Harness examples
    label: HumanLayer CodeLayer — AI coding workflows
    url: https://www.humanlayer.dev/
  - group: 🛡️ Harness examples
    label: Agent Config
    url: https://agentconfig.org/
  - group: 🛡️ Harness examples
    label: Copilot Panorama — complete Copilot architecture
    url: https://gh.io/copilot-panorama
  - group: 🛡️ Harness examples
    label: Harness Map — study your harness
    url: https://github.com/theomonfort/harness-map
  - group: 🧩 Spec-driven
    label: GitHub Spec Kit — spec-driven development
    url: https://github.com/github/spec-kit
  - group: 🧩 Spec-driven
    label: Kiro Specs
    url: https://kiro.dev/docs/specs/
  - group: 📚 Context Engineering
    label: Context Engineering — interactive guide
    url: https://blog.cloud-eng.nl/context-engineering/
  - group: 📚 Context Engineering
    label: Well-Architected (GitHub)
    url: https://wellarchitected.github.com/
---

## At a Glance

<div class="hero-quote">
  <p>
    <strong>Harness Engineering</strong> means setting up the environment an AI agent works in.
  </p>
  <p>
    Define its goals and roles, provide context and tools, set guardrails, and check its results.
  </p>
</div>

## The Good Old Days

Old-school LLM chat was simple. You threw a prompt at the LLM, and the LLM returned an answer.

```mermaid
flowchart LR
  You[You] -->|Prompt| LLM[The LLM]
  LLM -->|Answer| You

  classDef human fill:#0b1826,stroke:#5eead4,color:#ecf7fb,stroke-width:2px;
  classDef llm fill:#1d1a10,stroke:#fcd34d,color:#fef3c7,stroke-width:2px;
  class You human;
  class LLM llm;
```

> In that world, context was almost entirely **assembled by hand inside the prompt**.

## Current

Today, an **agent / harness** with project context and tools stands in front of the LLM.

```mermaid
---
config:
  flowchart:
    htmlLabels: true
  themeCSS: |
    .nodeLabel { text-align: center !important; }
    .nodeLabel .llm-row { display: flex !important; flex-direction: row !important; justify-content: center !important; align-items: center !important; gap: 6px !important; margin-top: 4px !important; }
    .nodeLabel .llm-row img { width: 22px !important; height: 22px !important; object-fit: contain !important; }
    .nodeLabel .llm-row img.ms-ico { width: 17px !important; height: 17px !important; }
---
flowchart LR
  Project[You + Project] -->|prompts / instructions / skills / MCP| Agent[Copilot<br/>Claude Code<br/>Codex]
  Agent -->|answer / PR / edit| Project
  Agent -->|context| LLM["<b>LLM</b><div class='llm-row'><img src='/theomonfort/llm-openai.png' alt=''/><img src='/theomonfort/llm-anthropic.svg' alt=''/><img src='/theomonfort/llm-gemini.png' alt=''/><img src='/theomonfort/llm-grok.png' alt=''/><img class='ms-ico' src='/theomonfort/llm-microsoft.svg' alt=''/></div>"]
  LLM -->|next step| Agent
  Agent -->|tool call| Tools[Tools<br/>read / edit / run]
  Tools -->|result| Agent

  classDef human fill:#0b1826,stroke:#5eead4,color:#ecf7fb,stroke-width:2px;
  classDef llm fill:#1d1a10,stroke:#fcd34d,color:#fef3c7,stroke-width:2px;
  classDef agent fill:#0d1e18,stroke:#86efac,color:#dcfce7,stroke-width:2px;
  classDef tools fill:#11162c,stroke:#93a8ff,color:#e0e7ff,stroke-width:2px;
  class Project human;
  class LLM llm;
  class Agent agent;
  class Tools tools;
```

The agent manages **what to read, which tools to use, and how to return the result**.

## Under the Hood: Agent / Harness (Simplified) <input type="checkbox" id="code-harness-loop" class="demo-toggle" /><label class="h2-demo h2-info" for="code-harness-loop">&lt;/&gt; CODE</label>

<div class="demo-panel is-info">
<label class="demo-scrim" for="code-harness-loop" aria-label="Close code example"></label>
<div class="demo-window" role="group" aria-label="Simplified agent loop">
<div class="demo-head"><span class="demo-tag">CODE</span><span class="demo-name">Simplified agent loop</span><label class="demo-close" for="code-harness-loop" aria-label="Close">&#10005;</label></div>
<div class="info-body">
<p>Python-style pseudocode showing context setup and the execution loop.</p>

```python
# Setup
system_prompt = "You are a helpful coding assistant..."
available_tools = [search_web, read_file, edit_file, run_terminal]

# Agent loop
user_task = input("How can I help you?")
context = [system_prompt, available_tools, user_task]

while True:
    next_step = await llm.determine_next_step(context)
    context.append(next_step)

    if next_step.intent == "done":
        return next_step.final_answer

    result = await execute_tool(next_step.tool, next_step.args)
    context.append(result)
```

</div>
</div>
</div>

- **Execution loop**: The LLM chooses the next step. The harness runs the tool, adds its result to the context, and repeats until `done`.
- **Context management**: The harness supplies the system prompt, available tools, user task, and previous results with each LLM call.

## What to Harness With?

<div class="ctl-widget ctl-compact">
<div class="ctl-list">
<details class="ctl-item" name="harness-tools">
<summary class="ctl-btn"><span class="ctl-icon" aria-hidden="true">📋</span><span class="ctl-name">Repository-wide instructions</span><span class="ctl-when"><code>copilot-instructions.md</code></span><span class="ctl-toggle" aria-hidden="true"></span></summary>
<div class="ctl-body">
<p class="ctl-row"><span class="ctl-k">Location</span><span class="ctl-v"><code>.github/copilot-instructions.md</code></span></p>
<p class="ctl-row"><span class="ctl-k">Use</span><span class="ctl-v">Repository-wide custom instructions define conventions, guardrails, and verification commands.</span></p>
</div>
</details>
<details class="ctl-item" name="harness-tools">
<summary class="ctl-btn"><span class="ctl-icon" aria-hidden="true">📂</span><span class="ctl-name">Path-specific instructions</span><span class="ctl-when"><code>*.instructions.md</code></span><span class="ctl-toggle" aria-hidden="true"></span></summary>
<div class="ctl-body">
<p class="ctl-row"><span class="ctl-k">Location</span><span class="ctl-v"><code>.github/instructions/*.instructions.md</code> + <code>applyTo</code></span></p>
<p class="ctl-row"><span class="ctl-k">Use</span><span class="ctl-v">Path-specific custom instructions set rules for areas such as <code>tests/**</code> or <code>api/**</code>. VS Code also calls these file-based instructions.</span></p>
</div>
</details>
<details class="ctl-item" name="harness-tools">
<summary class="ctl-btn"><span class="ctl-icon" aria-hidden="true">🧩</span><span class="ctl-name">Agent skills</span><span class="ctl-when"><code>SKILL.md</code></span><span class="ctl-toggle" aria-hidden="true"></span></summary>
<div class="ctl-body">
<p class="ctl-row"><span class="ctl-k">Location</span><span class="ctl-v"><code>.github/skills/*/SKILL.md</code> or <code>~/.copilot/skills/</code></span></p>
<p class="ctl-row"><span class="ctl-k">Use</span><span class="ctl-v">Load specialized procedures when needed, such as writing PR descriptions or designing a frontend.</span></p>
</div>
</details>
<details class="ctl-item" name="harness-tools">
<summary class="ctl-btn"><span class="ctl-icon" aria-hidden="true">🤖</span><span class="ctl-name">Custom agents</span><span class="ctl-when"><code>*.agent.md</code></span><span class="ctl-toggle" aria-hidden="true"></span></summary>
<div class="ctl-body">
<p class="ctl-row"><span class="ctl-k">Location</span><span class="ctl-v"><code>.github/agents/*.agent.md</code> or <code>~/.copilot/agents/</code></span></p>
<p class="ctl-row"><span class="ctl-k">Use</span><span class="ctl-v">Switch roles, models, and available tools for the task.</span></p>
</div>
</details>
<details class="ctl-item" name="harness-tools">
<summary class="ctl-btn"><span class="ctl-icon" aria-hidden="true">🪝</span><span class="ctl-name">Hooks</span><span class="ctl-when"><code>*.json</code></span><span class="ctl-toggle" aria-hidden="true"></span></summary>
<div class="ctl-body">
<p class="ctl-row"><span class="ctl-k">Location</span><span class="ctl-v"><code>.github/hooks/*.json</code></span></p>
<p class="ctl-row"><span class="ctl-k">Use</span><span class="ctl-v">Run scripts before or after tool execution to deny an action, log it, or send a notification.</span></p>
</div>
</details>
<details class="ctl-item" name="harness-tools">
<summary class="ctl-btn"><span class="ctl-icon" aria-hidden="true">🔌</span><span class="ctl-name">MCP servers</span><span class="ctl-when">MCP config</span><span class="ctl-toggle" aria-hidden="true"></span></summary>
<div class="ctl-body">
<p class="ctl-row"><span class="ctl-k">Location</span><span class="ctl-v">Your agent's MCP configuration file.</span></p>
<p class="ctl-row"><span class="ctl-k">Use</span><span class="ctl-v">Connect to tools and services such as GitHub, Figma, Playwright, Jira, and Salesforce.</span></p>
</div>
</details>
<details class="ctl-item" name="harness-tools">
<summary class="ctl-btn"><span class="ctl-icon" aria-hidden="true">🔐</span><span class="ctl-name">Tool permissions</span><span class="ctl-when">Host settings</span><span class="ctl-toggle" aria-hidden="true"></span></summary>
<div class="ctl-body">
<p class="ctl-row"><span class="ctl-k">Location</span><span class="ctl-v">Your agent host's permission settings.</span></p>
<p class="ctl-row"><span class="ctl-k">Use</span><span class="ctl-v">Control whether the agent can read and search, edit files, or run commands.</span></p>
</div>
</details>
</div>
</div>

## Ecosystem Comparison <a class="h2-doc" href="https://agents.md/" target="_blank" rel="noopener noreferrer">📖 Docs</a>

Some formats are shared across tools. Path-specific rules and custom agents have no single cross-tool format.

| Layer | GitHub / Copilot | Open Ecosystem |
| --- | --- | --- |
| Global instructions | `.github/copilot-instructions.md` | `AGENTS.md` |
| Path-specific rules | `.github/instructions/*.instructions.md` | No shared glob format. `src/AGENTS.md` scopes a directory. |
| Skills (project) | `.github/skills/*/SKILL.md` | `.agents/skills/*/SKILL.md` |
| Skills (personal) | `~/.copilot/skills/` | `~/.agents/skills/` |
| Custom agents | <a href="https://docs.github.com/en/copilot/reference/custom-agents-configuration" target="_blank" rel="noopener noreferrer"><code>.github/agents/*.agent.md</code></a> | E.g. Claude Code: <a href="https://code.claude.com/docs/en/sub-agents#choose-the-subagent-scope" target="_blank" rel="noopener noreferrer"><code>.claude/agents/*.md</code></a> |
| MCP / tools | `mcp.config` | `mcp.config` |

## Harness for coding this website

<div class="harness-map">
  <svg viewBox="0 0 940 566" role="img" aria-label="Diagram of the harness that builds this site" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <style>html[data-theme='retro'] .harness-map svg text{font-family:'DotGothic16',monospace}</style>
      <marker id="hm-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0,0 L10,5 L0,10 z" fill="var(--c-gb-green)"/>
      </marker>
    </defs>
    <path d="M310,290 H340 V175 H374" fill="none" stroke="var(--c-gb-green)" stroke-width="2.5" marker-end="url(#hm-arrow)"/>
    <path d="M310,290 H374" fill="none" stroke="var(--c-gb-green)" stroke-width="2.5" marker-end="url(#hm-arrow)"/>
    <path d="M499,140 V98" fill="none" stroke="var(--c-gb-green)" stroke-width="2.5" marker-end="url(#hm-arrow)"/>
    <path d="M499,325 V367" fill="none" stroke="var(--c-gb-green)" stroke-width="2.5" marker-end="url(#hm-arrow)"/>
    <path d="M374,303 H356 V520 H374" fill="none" stroke="var(--c-gb-green)" stroke-width="2.5" marker-end="url(#hm-arrow)"/>
    <path d="M624,175 H652 V80 H688" fill="none" stroke="var(--c-gb-green)" stroke-width="2.5" marker-end="url(#hm-arrow)"/>
    <path d="M624,290 H652 V195 H688" fill="none" stroke="var(--c-gb-green)" stroke-width="2.5" marker-end="url(#hm-arrow)"/>
    <path d="M624,290 H688" fill="none" stroke="var(--c-gb-green)" stroke-width="2.5" marker-end="url(#hm-arrow)"/>
    <path d="M624,290 H678 V390 H688" fill="none" stroke="var(--c-gb-green)" stroke-width="2.5" marker-end="url(#hm-arrow)"/>
    <path d="M624,405 H668 V505 H688" fill="none" stroke="var(--c-gb-green)" stroke-width="2.5" marker-end="url(#hm-arrow)"/>
    <rect x="24" y="249" width="290" height="90" rx="2" fill="var(--c-shadow-ink)"/>
    <rect x="20" y="245" width="290" height="90" rx="2" fill="var(--c-midnight)" stroke="var(--c-neon-cyan)" stroke-width="2"/>
    <text x="165" y="264" text-anchor="middle" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="19" font-weight="700" fill="var(--c-neon-cyan)" aria-label="Orchestrator: Theo OR GitHub App Projects"><tspan x="165">Orchestrator</tspan><tspan x="165" dy="22">Theo OR</tspan><tspan x="165" dy="22">GitHub App Projects</tspan></text>
    <text x="165" y="329" text-anchor="middle" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="13" fill="#aeb6c2">+ instructions / prompts</text>
    <rect x="378" y="29" width="250" height="70" rx="2" fill="var(--c-shadow-ink)"/>
    <rect x="374" y="25" width="250" height="70" rx="2" fill="var(--c-midnight)" stroke="#8b949e" stroke-width="2"/>
    <text x="499" y="54" text-anchor="middle" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="19" font-weight="700" fill="#d0d7de">Explore / Research</text>
    <text x="499" y="76" text-anchor="middle" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="13" fill="#aeb6c2">CLI Built-in Agents</text>
    <rect x="378" y="144" width="250" height="70" rx="2" fill="var(--c-shadow-ink)"/>
    <rect x="374" y="140" width="250" height="70" rx="2" fill="var(--c-midnight)" stroke="var(--c-neon-cyan)" stroke-width="2"/>
    <text x="499" y="165" text-anchor="middle" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="19" font-weight="700" fill="var(--c-neon-cyan)">planner</text>
    <text x="499" y="185" text-anchor="middle" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="13" fill="#aeb6c2">Custom agent</text>
    <text x="616" y="201" text-anchor="end" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="11.5" letter-spacing="1" fill="var(--c-gb-green)">LOCAL</text>
    <text x="382" y="201" text-anchor="start" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="11.5" letter-spacing="0.5" fill="var(--c-crt-amber)">Copilot Fusion</text>
    <rect x="378" y="259" width="250" height="70" rx="2" fill="var(--c-shadow-ink)"/>
    <rect x="374" y="255" width="250" height="70" rx="2" fill="var(--c-midnight)" stroke="#8b949e" stroke-width="2"/>
    <text x="499" y="280" text-anchor="middle" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="19" font-weight="700" fill="#d0d7de">Coding</text>
    <text x="499" y="300" text-anchor="middle" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="13" fill="#aeb6c2">CLI Built-in Agents</text>
    <text x="382" y="316" text-anchor="start" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="11.5" letter-spacing="0.5" fill="var(--c-crt-amber)">Copilot Fusion</text>
    <rect x="378" y="374" width="250" height="70" rx="2" fill="var(--c-shadow-ink)"/>
    <rect x="374" y="370" width="250" height="70" rx="2" fill="var(--c-midnight)" stroke="var(--c-neon-cyan)" stroke-width="2"/>
    <text x="499" y="389" text-anchor="middle" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="19" font-weight="700" fill="var(--c-neon-cyan)" aria-label="playwright-test-generator"><tspan x="499">playwright-test-</tspan><tspan x="499" dy="20">generator</tspan></text>
    <text x="616" y="431" text-anchor="end" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="13" fill="#aeb6c2">Custom agent</text>
    <text x="616" y="409" text-anchor="end" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="11.5" letter-spacing="1" fill="var(--c-gb-green)">LOCAL</text>
    <text x="382" y="431" text-anchor="start" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="11.5" letter-spacing="0.5" fill="var(--c-crt-amber)">Copilot Fusion</text>
    <rect x="378" y="489" width="250" height="70" rx="2" fill="var(--c-shadow-ink)"/>
    <rect x="374" y="485" width="250" height="70" rx="2" fill="var(--c-midnight)" stroke="#8b949e" stroke-width="2"/>
    <text x="499" y="510" text-anchor="middle" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="19" font-weight="700" fill="#d0d7de">Review</text>
    <text x="499" y="530" text-anchor="middle" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="13" fill="#aeb6c2">CLI Built-in · Rubber Duck</text>
    <text x="382" y="546" text-anchor="start" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="11.5" letter-spacing="0.5" fill="var(--c-crt-amber)">Copilot Fusion</text>
    <rect x="692" y="51" width="240" height="66" rx="2" fill="var(--c-shadow-ink)"/>
    <rect x="688" y="47" width="240" height="66" rx="2" fill="var(--c-midnight)" stroke="var(--c-neon-magenta)" stroke-width="2"/>
    <text x="808" y="74" text-anchor="middle" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="19" font-weight="700" fill="var(--c-neon-magenta)">Grill-me</text>
    <text x="808" y="96" text-anchor="middle" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="13" fill="#aeb6c2">Skill</text>
    <text x="920" y="104" text-anchor="end" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="11.5" letter-spacing="1" fill="var(--c-gb-green)">LOCAL</text>
    <rect x="692" y="166" width="240" height="66" rx="2" fill="var(--c-shadow-ink)"/>
    <rect x="688" y="162" width="240" height="66" rx="2" fill="var(--c-midnight)" stroke="var(--c-gb-green)" stroke-width="2"/>
    <text x="808" y="189" text-anchor="middle" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="19" font-weight="700" fill="var(--c-gb-green)">MCP Context7</text>
    <text x="808" y="211" text-anchor="middle" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="13" fill="#aeb6c2">MCP server</text>
    <text x="920" y="219" text-anchor="end" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="11.5" letter-spacing="1" fill="var(--c-gb-green)">LOCAL</text>
    <rect x="692" y="261" width="240" height="66" rx="2" fill="var(--c-shadow-ink)"/>
    <rect x="688" y="257" width="240" height="66" rx="2" fill="var(--c-midnight)" stroke="var(--c-neon-magenta)" stroke-width="2"/>
    <text x="808" y="284" text-anchor="middle" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="19" font-weight="700" fill="var(--c-neon-magenta)">Slide Creator</text>
    <text x="808" y="306" text-anchor="middle" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="13" fill="#aeb6c2">Skill</text>
    <text x="920" y="314" text-anchor="end" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="11.5" letter-spacing="1" fill="var(--c-crt-amber)">REPO</text>
    <rect x="692" y="361" width="240" height="66" rx="2" fill="var(--c-shadow-ink)"/>
    <rect x="688" y="357" width="240" height="66" rx="2" fill="var(--c-midnight)" stroke="var(--c-neon-magenta)" stroke-width="2"/>
    <text x="808" y="384" text-anchor="middle" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="19" font-weight="700" fill="var(--c-neon-magenta)">Prototyper</text>
    <text x="808" y="406" text-anchor="middle" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="13" fill="#aeb6c2">Skill</text>
    <text x="920" y="414" text-anchor="end" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="11.5" letter-spacing="1" fill="var(--c-crt-amber)">REPO</text>
    <rect x="692" y="476" width="240" height="66" rx="2" fill="var(--c-shadow-ink)"/>
    <rect x="688" y="472" width="240" height="66" rx="2" fill="var(--c-midnight)" stroke="var(--c-gb-green)" stroke-width="2"/>
    <text x="808" y="499" text-anchor="middle" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="19" font-weight="700" fill="var(--c-gb-green)">MCP Playwright</text>
    <text x="808" y="521" text-anchor="middle" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="13" fill="#aeb6c2">MCP server</text>
    <text x="920" y="529" text-anchor="end" font-family="'IBM Plex Mono', 'IBM Plex Sans JP', monospace" font-size="11.5" letter-spacing="1" fill="var(--c-gb-green)">LOCAL</text>
  </svg>
</div>

## Harness Map: study your harness <a class="h2-doc" href="https://github.com/theomonfort/harness-map" target="_blank" rel="noopener noreferrer">📖 Docs</a> <input type="checkbox" id="preview-harness-map" class="demo-toggle" /><label class="h2-demo h2-info" for="preview-harness-map">Activity screenshot</label> <input type="checkbox" id="preview-harness-workflows" class="demo-toggle" /><label class="h2-demo h2-info" for="preview-harness-workflows">Workflows screenshot</label> <input type="checkbox" id="demo-harness-prompt" class="demo-toggle" /><label class="h2-demo" for="demo-harness-prompt">&#9658; DEMO</label>

<div class="demo-panel is-info harness-previews">
<div class="harness-preview harness-screenshot harness-activity">
<label class="demo-scrim" for="preview-harness-map" aria-label="Close screenshot"></label>
<div class="demo-window" role="group" aria-label="Harness Map screenshot">
<div class="demo-head"><span class="demo-tag">HARNESS MAP / ACTIVITY</span><label class="demo-close" for="preview-harness-map" aria-label="Close screenshot">&#10005;</label></div>
<img src="/theomonfort/playbook/img/harness-map-activity.png" width="1372" height="987" loading="lazy" alt="Harness Map Activity tab showing the agents, instructions, skills, MCP servers, and extensions used in a live Copilot session." />
</div>
</div>
<div class="harness-preview harness-screenshot harness-workflows">
<label class="demo-scrim" for="preview-harness-workflows" aria-label="Close screenshot"></label>
<div class="demo-window" role="group" aria-label="Agentic Workflows screenshot">
<div class="demo-head"><span class="demo-tag">HARNESS MAP / AGENTIC WORKFLOWS</span><label class="demo-close" for="preview-harness-workflows" aria-label="Close screenshot">&#10005;</label></div>
<img src="/theomonfort/playbook/img/harness-map-workflows.png" width="1317" height="925" loading="lazy" alt="Agentic Workflows tab for github/gh-aw, showing each workflow's latest run status and attributed merged pull requests." />
</div>
</div>
<div class="harness-preview harness-prompt">
<label class="demo-scrim" for="demo-harness-prompt" aria-label="Close demo prompt"></label>
<div class="demo-window" role="group" aria-label="Harness Map demo prompt">
<div class="demo-head"><span class="demo-tag">DEMO / HARNESS MAP</span><label class="demo-close" for="demo-harness-prompt" aria-label="Close demo prompt">&#10005;</label></div>
<div class="info-body">
<p>Open Harness Map’s Activity view, then copy this prompt into a Copilot session in a worktree of <a class="retro-link" href="https://github.com/theomonfort/theomonfort" target="_blank" rel="noopener noreferrer">theomonfort/theomonfort ↗</a>.</p>
<textarea readonly rows="12" lang="en" aria-label="Demo prompt" spellcheck="false">Harness Map demo: I want to see the Activity tab come to life with multiple agents, skills, and MCP servers. Work in this worktree. Do not commit, push, or create a PR or issue.&#10;&#10;Goal: Create a playbook entry introducing Harness Map as slides in Japanese and English (src/content/playbook/ja/harness-map.md and src/content/playbook/en/harness-map.md).&#10;&#10;0. Before doing anything else, call the skill tool with md-slides-creator. Write the slides yourself in the main session; do not delegate that part.
1. Launch three agents in parallel:
   - Have an explore agent read src/content/playbook/ja/harness-engineering.md (including the Harness Map slide) and agent-skills.md, and summarize how their slides are structured.
   - Have an explore agent list the skills (.github/skills) and instructions (.github/instructions) in this repository.
   - Have a research agent read the README of &lt;copilot-ref kind="repo" target-id="https://github.com/theomonfort/harness-map" label="theomonfort/harness-map" /&gt; and summarize what each tab shows (Harness, Activity, Agentic Workflows).
2. Outline the deck in no more than six slides, covering the title, problem, three tabs, demo, and links. Ask a rubber-duck agent to critique the outline.
3. Write both files following the md-slides-creator skill exactly (frontmatter, one slide per H2, retro visual blocks). Add a link to the new entry in harness-engineering.md.
4. Ask a general-purpose agent to load the frontend-design skill, review the visual blocks, and suggest up to three improvements. Apply the straightforward ones.
5. Run `pnpm dev`. Using the Playwright MCP server (not browser-use), open /theomonfort/playbook/harness-map and /theomonfort/en/playbook/harness-map on the reported port. Enter presentation mode, capture two slides, and check for console errors.
6. Ask a code-review agent to review the diff. Fix only significant issues.
7. Stop the dev server, close the Playwright browser, and finish with a summary of no more than five lines with the screenshots.</textarea>
</div>
</div>
</div>
</div>

<strong>Harness Map</strong> is a Copilot app canvas extension that maps a repository's harness: what is configured, and what Copilot actually used. <a class="retro-link" href="https://github.com/theomonfort/harness-map" target="_blank" rel="noopener noreferrer">theomonfort/harness-map ↗</a>

| Tab | What you learn |
| --- | --- |
| 🗺️ Harness map | Agents, instructions, skills, MCP, hooks. Also covers Claude Code, Codex, Cursor, and more |
| 📊 Usage | Which instructions, skills, and MCP servers this session actually used |
| 🔀 Copilot Fusion | Model routing decisions and live progress |
| ⚙️ Agentic Workflows | Latest run of each workflow and how many merged PRs it produced |

```sh
git clone https://github.com/theomonfort/harness-map.git \
  ~/.copilot/extensions/harness-map
```
