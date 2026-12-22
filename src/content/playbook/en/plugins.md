---
title: Plugins
titleEn: Plugins
summary: Package skills, agents, MCP integrations, and hooks together, then distribute and enforce approved plugins with managed settings.
icon: 🧩
color: green
order: 6.5
category: plan
related: ['agent-skills', 'custom-agent', 'mcp', 'governance', 'cli']
links:
  - group: 📖 Official Documentation
    label: About plugins
    url: https://docs.github.com/en/enterprise-cloud@latest/copilot/concepts/customizations/plugins
  - group: 📖 Official Documentation
    label: Managing plugin marketplaces and plugins
    url: https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/administer-copilot/manage-for-enterprise/use-managed-settings/manage-plugin-marketplaces-and-plugins
  - group: 📖 Official Documentation
    label: Enterprise managed settings and client support
    url: https://docs.github.com/en/enterprise-cloud@latest/copilot/reference/enterprise-administrators/enterprise-managed-settings
  - group: 📖 Official Documentation
    label: Deploying managed settings
    url: https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/use-managed-settings/deploy-managed-settings
  - group: 📖 Official Documentation
    label: Agent Plugins 1.0, build a plugin
    url: https://agent-plugins.org/plugin-authors/build-an-agent-plugin
  - group: 🌟 Community Plugins
    label: Browse awesome-copilot plugins
    url: https://awesome-copilot.github.com/plugins/
  - group: 🛠️ Reference Implementation
    label: agent-plugins-example, example plugin and migration guide
    url: https://github.com/agentplugins/agent-plugins-example
---

## In a nutshell

<div class="hero-quote">
  <p><strong>Plugins</strong> bundle Copilot capabilities into <strong>one reusable package</strong>.</p>
  <p>Install a toolkit yourself, or distribute a <strong>required company baseline</strong> through managed settings.</p>
</div>

## What plugins bundle <a class="h2-doc" href="https://docs.github.com/en/enterprise-cloud@latest/copilot/concepts/customizations/plugins" target="_blank" rel="noopener noreferrer">📖 Docs</a>

Install skills, MCP integrations, custom agents, hooks or interactive canvases together as a single package. Available components depend on the client.

- **Less setup:** install related capabilities together.
- **Share team tools and workflows** across projects.
- **Use community plugins** or package your own.

**Testing toolkit (illustrative):** test skill + review agent + test-report MCP.<br />
<a class="retro-link" href="https://github.com/github/awesome-copilot/blob/main/extensions/ai-credits-breakdown/README.md" target="_blank" rel="noopener noreferrer">AI Credits Breakdown ↗</a>: interactive usage canvas for the Copilot app.

## Install and use a plugin <a class="h2-doc" href="https://docs.github.com/en/enterprise-cloud@latest/copilot/concepts/customizations/plugins" target="_blank" rel="noopener noreferrer">📖 Docs</a>

In **Copilot CLI**, two marketplaces ship built in: **`copilot-plugins`** (GitHub) and **`awesome-copilot`** (community).

| Command | What it does |
| --- | --- |
| 🔍 `copilot plugin marketplace browse awesome-copilot` | Browse plugins |
| 📥 `copilot plugin install <name>@awesome-copilot` | Install a plugin |
| 📋 `copilot plugin list` | Check installed plugins |
| 🗑️ `copilot plugin uninstall <name>` | Remove a plugin |

Manual CLI installs are **user-level, not per-repo**, in `~/.copilot/installed-plugins/`. Managed policy can restrict these choices.

## Enforce company plugins <a class="h2-doc" href="https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/administer-copilot/manage-for-enterprise/use-managed-settings/manage-plugin-marketplaces-and-plugins" target="_blank" rel="noopener noreferrer">📖 Docs</a>

**One managed policy across supported clients.** Required plugins are installed automatically; users cannot disable them locally.

| Key in `managed-settings.json` | Control |
| --- | --- |
| `extraKnownMarketplaces` | Add a company catalog; `autoUpdate` controls updates |
| `enabledPlugins` | Require (`true`) or block (`false`) a plugin |
| `strictKnownMarketplaces` | Allowlisted sources only; disables built-in catalogs |
| `strictPluginOnlyCustomization` | Restrict selected categories to plugins / managed settings |

**Supported (as of 2026-12-02):** VS Code, CLI, Copilot app, JetBrains, and the GitHub Actions cloud agent. **Visual Studio is out of scope.** Cloud sandbox sessions do not support these plugin keys.

## Company rollout example <a class="h2-doc" href="https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/use-managed-settings/deploy-managed-settings" target="_blank" rel="noopener noreferrer">📖 Docs</a> <input type="checkbox" id="demo-plugins-rollout" class="demo-toggle" /><label class="h2-demo" for="demo-plugins-rollout">&#9658; DEMO</label>

<div class="demo-panel">
<label class="demo-scrim" for="demo-plugins-rollout" aria-label="Close demo steps"></label>
<div class="demo-window" role="group" aria-label="Demo steps">
<div class="demo-head"><span class="demo-tag">DEMO</span><span class="demo-name">Managed plugin rollout</span><span class="demo-note">FOR PRESENTER ONLY</span><label class="demo-close" for="demo-plugins-rollout" aria-label="Close">&#10005;</label></div>
<ol class="demo-steps">
<li>
<p class="demo-step-title">OPEN THE COMPANY POLICY</p>
<p><a href="https://github.com/irl-odyssey/.github-private/blob/main/copilot/managed-settings.json" target="_blank" rel="noopener noreferrer">irl-odyssey/.github-private: managed-settings.json ↗</a> (private, access required).</p>
<p>Show <code class="demo-path">extraKnownMarketplaces</code> and the required plugin in <code class="demo-path">enabledPlugins</code>. Reading this file does not activate the policy.</p>
</li>
<li>
<p class="demo-step-title">INSPECT THE PLUGIN</p>
<p><a href="https://github.com/irl-odyssey/theo-plugin-marketplace" target="_blank" rel="noopener noreferrer">irl-odyssey/theo-plugin-marketplace ↗</a> (private, access required).</p>
<p>Open <code class="demo-path">.github/plugin/marketplace.json</code>, then follow the required plugin's source to its manifest and skills. Match <code class="demo-path">plugin-name@marketplace-name</code> to the policy.</p>
</li>
<li>
<p class="demo-step-title">SHOW THE RESTRICTIONS</p>
<p>Explain the catalog allowlist in <code class="demo-path">strictKnownMarketplaces</code>, updates via <code class="demo-path">autoUpdate</code>, and selected categories in <code class="demo-path">strictPluginOnlyCustomization</code>.</p>
<p class="demo-out">These restrict customization sources, not whether the model follows every instruction.</p>
</li>
<li>
<p class="demo-step-title">LOAD THE MANAGED SETTINGS</p>
<p>Prerequisite: an administrator has deployed the policy to the intended enterprise / organization scope. Sign in with an eligible account that can read both private repositories, then restart a supported client, for example Copilot CLI.</p>
<p>Run <code class="demo-cmd">copilot plugin list</code> to inspect the installed baseline.</p>
</li>
<li>
<p class="demo-step-title">VERIFY ENFORCEMENT</p>
<p>Confirm the required plugin is enabled and cannot be disabled by a local preference. In VS Code, inspect the plugin in Chat: Open Customizations.</p>
<p class="demo-out">If missing, check account / scope, repository access, client support and policy refresh before presenting enforcement as active. Do not use Visual Studio or a cloud sandbox for this demo.</p>
</li>
</ol>
</div>
</div>

**Package once, deploy centrally, verify on the client.**

| Layer | Responsibility |
| --- | --- |
| Company marketplace | Version and review shared skills, agents and integrations |
| Managed settings | Select required plugins and approved sources |
| Supported clients | Load the same required baseline across projects |

The demo opens a **private company policy and marketplace** (access required). Local plugin installation alone does not enforce a company baseline.

## Set plugin defaults for a team <a class="h2-doc" href="https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-organization/configure-plugins-for-organization-teams" target="_blank" rel="noopener noreferrer">📖 Docs</a>

**Give your team a shared setup without making plugins mandatory.**

- **Set up:** A team maintainer or organization owner opens **Teams → team → Customize Copilot** and selects individual plugins. Adding a marketplace only makes its plugins available to browse.
- **Who gets them:** Direct members of the organization team only, not members of child teams. Available with Copilot Business and Enterprise in VS Code, Copilot CLI, and the Copilot app.
- **Policy wins:** Members can turn off team defaults. Organization and enterprise policies still control required or blocked plugins and allowed marketplaces.

<a class="retro-link" href="https://github.com/orgs/octodemo/teams/theo-team/copilot" target="_blank" rel="noopener noreferrer">Open demo: octodemo → theo-team → Customize Copilot ↗</a>
