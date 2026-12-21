---
title: MCP Server (Model Context Protocol)
titleEn: MCP Server
summary: MCP is a method for providing additional context to AI models.
icon: /theomonfort/mcp.png
color: green
accent:
  text: text-gb-green
  border: border-gb-green
  glow: hover:shadow-neon-green
  shadow: shadow-neon-green
  hex: "#86efac"
order: 4
category: plan
related: ['agent-skills']
links:
  - label: MCP official (modelcontextprotocol.io)
    url: https://modelcontextprotocol.io/introduction
  - label: GitHub Docs — MCP
    url: https://docs.github.com/en/copilot/concepts/context/mcp
  - label: VS Code — MCP servers
    url: https://code.visualstudio.com/docs/agent-customization/mcp-servers
  - label: GitHub Docs - Copilot CLI MCP configuration
    url: https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference#mcp-server-configuration
  - label: GitHub official MCP server
    url: https://github.com/github/github-mcp-server
  - label: GitHub Docs — Configure an MCP server allowlist (enterprise)
    url: https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-mcp-usage/configure-enterprise-allowlist
  - label: GitHub Docs — MCP server usage in your company
    url: https://docs.github.com/en/copilot/concepts/enterprise/mcp-management
  - label: GitHub Docs — MCP and the cloud agent
    url: https://docs.github.com/en/copilot/concepts/agents/cloud-agent/mcp-and-cloud-agent
  - group: 📖 Official Documentation
    label: Copilot connectors
    url: https://docs.github.com/en/copilot/concepts/customizations/copilot-connectors
  - group: 📖 Official Documentation
    label: Supported Copilot connectors
    url: https://docs.github.com/en/copilot/reference/supported-connectors
  - group: 🔌 Explore connectors
    label: Copilot customization page
    url: https://github.com/copilot/customize
  - group: 📖 Official Documentation
    label: Using MCP Apps in the Copilot app
    url: https://docs.github.com/en/copilot/how-tos/github-copilot-app/customize-github-copilot-app#using-mcp-apps
  - group: 📖 Official Documentation
    label: MCP Apps specification (modelcontextprotocol.io)
    url: https://modelcontextprotocol.io/extensions/apps/overview
  - group: 🧪 Demo
    label: Excalidraw MCP server
    url: https://github.com/excalidraw/excalidraw-mcp#remote-recommended
  - group: 📰 Recent Changelog
    label: "MCP Apps in the GitHub Copilot app (public preview, 2026-12-16)"
    url: https://github.blog/changelog/2026-12-16-mcp-apps-in-ghcp-app-public-preview/
  - group: 📰 Recent Changelog
    label: "Copilot connectors in VS Code (public preview, 2026-10-28)"
    url: https://github.blog/changelog/2026-10-28-github-copilot-in-vs-code-universe-releases#connect-services-with-copilot-connectors
  - group: 📰 Recent Changelog
    label: "MCP allowlists in enterprise managed settings (GA, 2026-08-06)"
    url: https://github.blog/changelog/2026-08-06-mcp-allowlists-in-enterprise-managed-settings/
  - group: 📰 Recent Changelog
    label: "Secret scanning with GitHub MCP Server is now GA (2026-05-05)"
    url: https://github.blog/changelog/2026-05-05-secret-scanning-with-github-mcp-server-is-now-generally-available
  - group: 📰 Recent Changelog
    label: "Dependency scanning with GitHub MCP Server (public preview) (2026-05-05)"
    url: https://github.blog/changelog/2026-05-05-dependency-scanning-with-github-mcp-server-is-in-public-preview
---

## In a nutshell

<div class="hero-quote">

MCP stands for "Model Context Protocol" — a protocol for providing additional context and capabilities to AI models.

</div>

## How it works

Inside **Copilot (VS Code / Copilot CLI, etc.)**, each connection pairs **1 MCP Client ⇄ 1 MCP Server**.

<div class="mcp-diagram" role="img" aria-label="Five clients inside Copilot connect one-to-one to MCP servers over stdio or HTTP. Each server calls its external tool's API and returns results.">
<div class="mcp-flow">
<div class="mcp-host">
<div class="mcp-flow-heading"><strong>Copilot</strong><small>VS Code / Copilot CLI</small></div>
<div class="mcp-node">Client 1</div>
<div class="mcp-node">Client 2</div>
<div class="mcp-node">Client 3</div>
<div class="mcp-node">Client 4</div>
<div class="mcp-node">Client 5</div>
</div>
<div class="mcp-flow-heading"><small>Transport</small></div>
<div class="mcp-flow-heading"><strong>MCP Servers</strong></div>
<div class="mcp-flow-heading"><small>API</small></div>
<div class="mcp-flow-heading"><strong>External tools</strong></div>
<div class="mcp-connection"><small>stdio</small><span>⇄</span></div><div class="mcp-node mcp-server">Work IQ</div><div class="mcp-connection">⇄</div><div class="mcp-node mcp-tool">Work IQ</div>
<div class="mcp-connection"><small>HTTP</small><span>⇄</span></div><div class="mcp-node mcp-server">GitHub</div><div class="mcp-connection">⇄</div><div class="mcp-node mcp-tool">GitHub</div>
<div class="mcp-connection"><small>stdio</small><span>⇄</span></div><div class="mcp-node mcp-server">Playwright</div><div class="mcp-connection">⇄</div><div class="mcp-node mcp-tool">Playwright</div>
<div class="mcp-connection"><small>stdio</small><span>⇄</span></div><div class="mcp-node mcp-server">Context7</div><div class="mcp-connection">⇄</div><div class="mcp-node mcp-tool">Context7</div>
<div class="mcp-connection"><small>stdio</small><span>⇄</span></div><div class="mcp-node mcp-server">Salesforce</div><div class="mcp-connection">⇄</div><div class="mcp-node mcp-tool">Salesforce</div>
</div>
</div>

## Why does it matter?

Three values MCP brings:

<div class="ctl-widget ctl-compact ctl-tight">
<div class="ctl-list">
<details class="ctl-item" name="mcp-values">
<summary class="ctl-btn"><span class="ctl-icon" aria-hidden="true">🧩</span><span class="ctl-name">Extensibility</span><span class="ctl-when">Operate external tools</span><span class="ctl-toggle" aria-hidden="true"></span></summary>
<div class="ctl-body">
<p>Make Copilot a <strong>single entry point</strong> for operating any external tool.</p>
<ul><li>Read and write requirements (<strong>Jira</strong>)</li><li>Create designs (<strong>Figma</strong>)</li><li>Generate and print 3D designs (<strong>Blender</strong> + 3D printer)</li><li>Check and edit email and calendar (<strong>Work IQ</strong>)</li><li>Connect to internal databases for analysis</li></ul>
</div>
</details>
<details class="ctl-item" name="mcp-values">
<summary class="ctl-btn"><span class="ctl-icon" aria-hidden="true">🔗</span><span class="ctl-name">Workflow integration</span><span class="ctl-when">Connect systems</span><span class="ctl-toggle" aria-hidden="true"></span></summary>
<div class="ctl-body"><p>No more custom glue code between individual tools. Copilot acts as a <strong>hub spanning multiple systems</strong>.</p></div>
</details>
<details class="ctl-item" name="mcp-values">
<summary class="ctl-btn"><span class="ctl-icon" aria-hidden="true">🌐</span><span class="ctl-name">Broad ecosystem support</span><span class="ctl-when">Build once, connect anywhere</span><span class="ctl-toggle" aria-hidden="true"></span></summary>
<div class="ctl-body"><p>MCP is an <strong>open protocol</strong> that is rapidly becoming the <strong>de facto standard</strong>. AI assistants, development tools like <strong>Visual Studio</strong>, and many other applications already support MCP: <strong>build once, connect anywhere</strong>. Perfectly suited for coding integrations.</p></div>
</details>
</div>
</div>

## Where does it run?

<div class="split-image">
  <div class="split-text">

There are **two ways** to run an MCP server.

1. With the **stdio method**, VS Code launches the MCP server as a **child process on your local machine**.
2. With the **HTTP method (SSE / streamable-http)**, the MCP server runs **in the cloud or on a remote server**, and VS Code simply **connects as a client**.

Choose based on your use case and security requirements.

  </div>
  <div class="split-figure">
    <img src="/theomonfort/mcp-activity-monitor.png" alt="Activity Monitor showing local MCP server processes" />
    <figcaption>In Activity Monitor, you can see local MCP servers running as <strong>child processes</strong> of <code>npm exec</code></figcaption>
  </div>
</div>

## Configuration in VS Code <a class="h2-doc" href="https://code.visualstudio.com/docs/agent-customization/mcp-servers" target="_blank" rel="noopener noreferrer">📖 Docs</a>

For the **Copilot harness**, open **Customizations → MCP Servers**.

**Workspace +** (not User) → **HTTP** → server URL and ID. Review any trust or sign-in prompts.

<div class="setup-cards">
  <div class="setup-card">
    <div class="setup-card-head">
      <code>.mcp.json</code>
      <span class="setup-card-tag tag-cyan">▸ Shared with repo</span>
    </div>
    <p><strong>Workspace</strong>: save at the repo root, with a top-level <code>mcpServers</code> object. Share via Git, never include credentials.</p>
  </div>
  <div class="setup-card">
    <div class="setup-card-head">
      <code>User</code>
      <span class="setup-card-tag tag-magenta">▸ Your machine only</span>
    </div>
    <p><strong>Global → Copilot Global</strong>: personal setup across workspaces, normally in <code>~/.copilot/mcp-config.json</code>. Not committed to the project.</p>
  </div>
</div>

> ⚠️ Root-file destination: enable **`chat.mcp.workspaceRootConfig.enabled`** (Experimental). Local compatibility: `.vscode/mcp.json` uses `servers` (labeled deprecated in the guided flow).

## Getting started with Copilot CLI <a class="h2-doc" href="https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference#mcp-server-configuration" target="_blank" rel="noopener noreferrer">📖 Docs</a>

The CLI also reads workspace-root **`.mcp.json`** with a top-level **`mcpServers`** object after you trust the folder. Migrating from `.vscode/mcp.json` requires changing `servers` to `mcpServers`, not just renaming the file.

```bash
# Add an MCP server
copilot mcp add <server-name>

# List existing servers
copilot mcp list
```

The GitHub official MCP server is connected out of the box. AI can operate Issues, PRs, Actions, and Code search just like running `gh` commands.

## <span class="mcp-connectors-title">Copilot connectors</span> <span class="mcp-connectors-links"><a class="h2-doc" href="https://docs.github.com/en/copilot/concepts/customizations/copilot-connectors" target="_blank" rel="noopener noreferrer">📖 Docs</a><a class="mcp-connectors-explore" href="https://github.com/copilot/customize" target="_blank" rel="noopener noreferrer">Explore connectors ↗</a></span>

<div class="mcp-connectors">
<style>
.prose-akq .mcp-connectors{font:clamp(16px,1.3vw,20px)/1.35 var(--font-prose),sans-serif;color:var(--c-phosphor)}
.prose-akq .mcp-connectors p{margin:0}
.prose-akq .mcp-connectors .mcp-connectors-status{padding:2px 6px;border:1px solid var(--c-crt-amber);color:var(--c-crt-amber);font-size:14px}
.prose-akq .mcp-connectors .mcp-connectors-lead{margin-bottom:10px;font-size:1.1em}
.prose-akq .mcp-connectors .mcp-connectors-compare{margin:0;table-layout:fixed;font-size:1em}
.prose-akq .mcp-connectors .mcp-connectors-compare th{font-size:1em;letter-spacing:0}
.prose-akq .mcp-connectors-compare th:first-child{width:17%}
.prose-akq .mcp-connectors-compare th:nth-child(2){width:40%}
.prose-akq .mcp-connectors-compare :is(th,td):last-child{background:rgb(var(--rgb-gb-green) / 0.07)}
.prose-akq .mcp-connectors-find{margin-top:10px}
.prose-akq .mcp-connectors-find-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px}
.prose-akq .mcp-connectors .mcp-connectors-find h3{margin:0;font-size:1em;line-height:1.3;color:var(--c-gb-green)}
.prose-akq .mcp-connectors-locations{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:0}
.prose-akq .mcp-connectors-locations > div{padding-top:6px;border-top:1px solid rgb(var(--rgb-phosphor) / 0.13)}
.prose-akq .mcp-connectors-locations dt{margin-bottom:4px;font-weight:600;font-size:14px}
.prose-akq .mcp-connectors-locations dd{margin:0;color:var(--c-fg-body)}
.prose-akq > h2:has(.mcp-connectors-title){display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px}
.prose-akq .mcp-connectors-links{display:inline-flex;flex-wrap:wrap;align-items:center;gap:6px}
.prose-akq h2 .mcp-connectors-links .h2-doc{margin:0;font-size:14px}
.prose-akq h2 .mcp-connectors-explore{display:inline-flex;padding:.2em .5em;border:1px solid rgb(var(--rgb-gb-green) / 0.53);color:var(--c-gb-green);font-size:14px;font-weight:400;line-height:1.4;letter-spacing:0;text-decoration:none;white-space:nowrap}
.prose-akq h2 .mcp-connectors-explore:hover,.prose-akq h2 .mcp-connectors-explore:focus-visible{border-color:var(--c-gb-green);text-decoration:underline}
.prose-akq h2 .mcp-connectors-explore:focus-visible{outline:2px solid var(--c-gb-green);outline-offset:2px}
body.present-mode .playbook-detail:has(.mcp-connectors.akq-slide-active){padding-top:88px;padding-bottom:72px}
body.present-mode .prose-akq > h2:has(.mcp-connectors-title){margin:0 0 12px;font-size:clamp(28px,2.2vw,36px);line-height:1.2;letter-spacing:0}
body.present-mode .prose-akq > h2:has(.mcp-connectors-title)::before{top:.35em}
@media(max-height:720px){body.present-mode .mcp-connectors .mcp-connectors-compare :is(th,td){padding-top:.25em;padding-bottom:.25em}}
@media(max-width:767px){body.present-mode .playbook-detail:has(.mcp-connectors.akq-slide-active){padding-left:20px;padding-right:20px}}
@media(max-width:520px){.prose-akq .mcp-connectors-locations{grid-template-columns:1fr}.prose-akq .mcp-connectors-compare th:first-child{width:20%}.prose-akq .mcp-connectors-compare th:nth-child(2){width:38%}}
</style>
<p class="mcp-connectors-lead"><b>MCP is the standard.</b> Connectors use MCP, with GitHub-managed setup and authentication: a ready-to-use integration.</p>
<table class="compact-table mcp-connectors-compare">
<thead><tr><th scope="col">Aspect</th><th scope="col">Manual MCP server</th><th scope="col">Copilot connector</th></tr></thead>
<tbody>
<tr><th scope="row">What it is</th><td>Tools/context via MCP</td><td>GitHub-verified MCP integration</td></tr>
<tr><th scope="row">Setup</th><td>Configure server and authentication yourself</td><td>Select service, sign in once, approve access</td></tr>
<tr><th scope="row">Availability</th><td>Where you configure it</td><td>Reuse across supported surfaces (excluding GitHub Actions sessions).</td></tr>
<tr><th scope="row">Choice</th><td>Custom / third-party</td><td>GitHub's supported catalog</td></tr>
</tbody>
</table>
<div class="mcp-connectors-find">
<div class="mcp-connectors-find-head"><h3>Where to find them</h3><span class="mcp-connectors-status">Public preview</span></div>
<dl class="mcp-connectors-locations">
<div><dt>Web / cloud</dt><dd><a class="retro-link" href="https://github.com/copilot/customize" target="_blank" rel="noopener noreferrer">Customization page ↗</a></dd></div>
<div><dt>Copilot app</dt><dd>Customize → MCP → GitHub verified</dd></div>
<div><dt>CLI</dt><dd><code>/mcp</code> → Connectors</dd></div>
<div><dt>VS Code</dt><dd>Agents window → Customizations</dd></div>
</dl>
</div>
</div>

## MCP Apps <span class="mcp-apps-status">Public preview</span> <a class="h2-doc" href="https://docs.github.com/en/copilot/how-tos/github-copilot-app/customize-github-copilot-app#using-mcp-apps" target="_blank" rel="noopener noreferrer">📖 Docs</a> <input type="checkbox" id="info-mcp-apps" class="demo-toggle" /><label class="h2-demo h2-info" for="info-mcp-apps">&#9432; NOTE</label> <input type="checkbox" id="demo-mcp-apps" class="demo-toggle" /><label class="h2-demo" for="demo-mcp-apps">&#9658; DEMO</label>

<div class="demo-panel mcp-apps-overlays">
<div class="mcp-apps-overlay mcp-apps-note-overlay">
<label class="demo-scrim" for="info-mcp-apps" aria-label="Close note"></label>
<div class="demo-window" role="group" aria-label="How to spot an MCP App">
<div class="demo-head"><span class="demo-tag">NOTE</span><span class="demo-name">How to spot an MCP App</span><label class="demo-close" for="info-mcp-apps" aria-label="Close">&#10005;</label></div>
<div class="info-body">
<p class="info-lead">The Copilot app <b>Installed</b> list does not distinguish them: they look like any MCP server. The only difference is <b>what the server declares</b>.</p>
<ol class="info-list">
<li><b>A <code>ui://</code> resource:</b> HTML with MIME type <code>text/html;profile=mcp-app</code>, rendered by the app in a sandbox.</li>
<li><b>Tools with <code>_meta.ui.resourceUri</code>:</b> calling them shows the UI (for example, Excalidraw <code>create_view</code>).</li>
<li><b>Tools with <code>_meta.ui.visibility: ["app"]</code>:</b> called only by the UI, hidden from the model.</li>
</ol>
<p class="info-sum">How to check: read the server README, or run a tool and see if a UI appears. Technically, look for <code>_meta.ui</code> in <code>tools/list</code>.</p>
</div>
</div>
</div>
<div class="mcp-apps-overlay mcp-apps-demo-overlay">
<label class="demo-scrim" for="demo-mcp-apps" aria-label="Close demo steps"></label>
<div class="demo-window" role="group" aria-label="Demo steps">
<div class="demo-head"><span class="demo-tag">DEMO</span><span class="demo-name">Draw a diagram with Excalidraw</span><span class="demo-note">FOR PRESENTER ONLY</span><label class="demo-close" for="demo-mcp-apps" aria-label="Close">&#10005;</label></div>
<ol class="demo-steps">
<li><p class="demo-step-title">CONNECT EXCALIDRAW</p><p>In the Copilot app, open <b>Customize → MCP</b> and add a custom server: <code class="demo-path">https://mcp.excalidraw.com/mcp</code> (HTTP, no account needed). <a class="retro-link" href="https://github.com/excalidraw/excalidraw-mcp#remote-recommended" target="_blank" rel="noopener noreferrer">README ↗</a></p></li>
<li><p class="demo-step-title">CHECK THE SETTING</p><p>Confirm <b>Settings → Experimental → Sessions → MCP Apps</b> is ON, then open a <b>new session</b>.</p></li>
<li><p class="demo-step-title">ASK</p><p><code class="demo-path">Use Excalidraw to draw the architecture of a GitHub flow: developer → PR → GitHub Actions (tests + Code Scanning) → Copilot review → merge → deployment.</code></p></li>
<li><p class="demo-step-title">INTERACT</p><p>The diagram draws live in the conversation. Pin it with <b>Open in side panel</b> and move a node by hand. Then ask: <code class="demo-path">Add Secret Scanning with push protection before the PR.</code></p><p class="demo-out">The same diagram updates in place. You move between chat and UI.</p></li>
</ol>
</div>
</div>
</div>

<div class="mcp-apps">
<style>
.prose-akq .mcp-apps{font:clamp(16px,1.3vw,20px)/1.4 var(--font-prose),sans-serif;color:var(--c-phosphor)}
.prose-akq .mcp-apps p{margin:0}
.prose-akq .mcp-apps .mcp-apps-lead{margin-bottom:12px;font-size:1.1em}
.prose-akq .mcp-apps-compare{display:grid;grid-template-columns:1fr auto 1fr;gap:12px;align-items:stretch}
.prose-akq .mcp-apps-panel{display:flex;flex-direction:column;gap:6px;padding:8px 10px;border:1px dashed rgb(var(--rgb-phosphor) / 0.3);background:var(--c-bg-elevated)}
.prose-akq .mcp-apps-after{border:2px solid var(--c-gb-green);box-shadow:0 0 8px rgb(var(--rgb-gb-green) / 0.35)}
.prose-akq .mcp-apps .mcp-apps-tag{font-weight:600;color:var(--c-fg-muted)}
.prose-akq .mcp-apps-after .mcp-apps-tag{color:var(--c-gb-green)}
.prose-akq .mcp-apps .mcp-apps-json{margin:0;padding:8px 10px;flex:1;background:var(--c-code-bg);border:1px solid var(--c-code-border);color:var(--c-code-fg);font:16px/1.5 'IBM Plex Mono',monospace;white-space:pre;overflow:hidden;display:flex;align-items:center}
.prose-akq .mcp-apps-ui{flex:1;display:flex;flex-direction:column;border:1px solid rgb(var(--rgb-gb-green) / 0.5);background:var(--c-bg-base)}
.prose-akq .mcp-apps-ui-bar{display:flex;justify-content:space-between;padding:3px 8px;border-bottom:1px solid rgb(var(--rgb-gb-green) / 0.4);font-size:13px;color:var(--c-gb-green)}
.prose-akq .mcp-apps-ui svg{display:block;width:100%;height:auto;flex:1}
.prose-akq .mcp-apps .mcp-apps-cap{font-size:.9em;color:var(--c-fg-body)}
.prose-akq .mcp-apps-arrow{align-self:center;font-size:28px;color:var(--c-gb-green)}
.prose-akq .mcp-apps-examples{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:12px 0 0}
.prose-akq .mcp-apps-examples > div{padding-top:6px;border-top:1px solid rgb(var(--rgb-phosphor) / 0.13)}
.prose-akq .mcp-apps-examples dt{margin-bottom:2px;font-weight:600}
.prose-akq .mcp-apps-examples dd{margin:0;color:var(--c-fg-body)}
.prose-akq h2 .mcp-apps-status{display:inline-block;margin-left:.35em;padding:.15em .45em;border:1px solid var(--c-crt-amber);color:var(--c-crt-amber);font-size:14px;font-weight:400;line-height:1.4;letter-spacing:0;vertical-align:middle;white-space:nowrap}
body.present-mode .playbook-detail:has(.mcp-apps.akq-slide-active){padding-top:88px;padding-bottom:72px}
@media(max-width:640px){.prose-akq .mcp-apps-compare,.prose-akq .mcp-apps-examples{grid-template-columns:1fr}.prose-akq .mcp-apps-arrow{transform:rotate(90deg);justify-self:center}}
</style>
<p class="mcp-apps-lead"><b>Tool results come back as a UI you can use, not just text.</b> Charts, dashboards, and forms work right in the conversation.</p>
<div class="mcp-apps-compare">
<div class="mcp-apps-panel">
<p class="mcp-apps-tag">Before: text / JSON only</p>
<pre class="mcp-apps-json">{ "metric": "p95_ms",
  "Mon": 210, "Tue": 230,
  "Wed": 880, "Thu": 245,
  "Fri": 220 }</pre>
<p class="mcp-apps-cap">Copilot summarizes it in prose. The spike is easy to miss.</p>
</div>
<div class="mcp-apps-arrow" aria-hidden="true">➜</div>
<div class="mcp-apps-panel mcp-apps-after">
<p class="mcp-apps-tag">MCP Apps: text / JSON + interactive UI</p>
<div class="mcp-apps-ui" role="img" aria-label="Bar chart of p95 latency by day. Wednesday spikes to 880 ms.">
<div class="mcp-apps-ui-bar"><span>chart ▸ p95 latency (ms)</span><span>⤢ side panel</span></div>
<svg viewBox="0 0 400 112" aria-hidden="true">
<g font-family="IBM Plex Sans JP, sans-serif" font-size="13" fill="#e8f4ff">
<g stroke="#e8f4ff" stroke-opacity="0.18" stroke-dasharray="3 3"><line x1="48" y1="51" x2="392" y2="51"/><line x1="48" y1="14" x2="392" y2="14"/></g>
<g text-anchor="end" fill-opacity="0.75"><text x="42" y="92">0</text><text x="42" y="55">500</text><text x="42" y="18">1000</text></g>
<rect x="65.4" y="72.5" width="34" height="15.5" fill="#00f0ff" fill-opacity="0.75"/>
<rect x="134.2" y="71" width="34" height="17" fill="#00f0ff" fill-opacity="0.75"/>
<rect x="203" y="22.9" width="34" height="65.1" fill="#ffb000"/>
<rect x="271.8" y="69.9" width="34" height="18.1" fill="#00f0ff" fill-opacity="0.75"/>
<rect x="340.6" y="71.7" width="34" height="16.3" fill="#00f0ff" fill-opacity="0.75"/>
<text x="220" y="19" text-anchor="middle" fill="#ffb000" font-weight="600">880</text>
<g stroke="#9bbc0f" stroke-width="1.5"><line x1="48" y1="88" x2="392" y2="88"/><line x1="48" y1="8" x2="48" y2="88"/></g>
<g text-anchor="middle"><text x="82.4" y="106">Mon</text><text x="151.2" y="106">Tue</text><text x="220" y="106">Wed</text><text x="288.8" y="106">Thu</text><text x="357.6" y="106">Fri</text></g>
</g>
</svg>
</div>
<p class="mcp-apps-cap">Hover, zoom, filter. Pin it with <b>Open in side panel</b>.</p>
</div>
</div>
<dl class="mcp-apps-examples">
<div><dt>🐙 GitHub MCP server</dt><dd>An editable PR view when creating a PR (title, branches, reviewers)</dd></div>
<div><dt>✏️ Excalidraw</dt><dd>Draw and edit architecture diagrams in the chat</dd></div>
<div><dt>🐶 Datadog</dt><dd>Explore latency charts and monitors</dd></div>
</dl>
</div>
