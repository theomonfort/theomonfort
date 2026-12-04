---
title: "Plugin Marketplaces & CLI"
group: "plan"
tags: ["copilot-plugin", "marketplaces", "cli", "governance", "plugins"]
aliases: ["copilot plugin"]
---

**Plugin Marketplaces & CLI** manage installation, local testing, and enterprise marketplace policies for [[Agent Plugins]].

## Built-in Marketplaces & CLI Commands

Two marketplaces ship out of the box: **`copilot-plugins`** (GitHub official) and **`awesome-copilot`** (community, shared with [[Skill Registries & CLI]]).

| Command | Action |
| --- | --- |
| `copilot plugin marketplace browse awesome-copilot` | Browse available plugins in a marketplace |
| `copilot plugin install <name>@awesome-copilot` | Install from a marketplace (also accepts `owner/repo`, `owner/repo:path`, or git URL) |
| `copilot plugin list` | Show installed plugins and their enabled state |
| `copilot plugin uninstall <name>` | Remove an installed plugin |
| `copilot --plugin-dir ./my-plugin` | Load a plugin directly from disk during development without installing |

## User-Level Install Scope & Enterprise Policy

- **User-Level Only**: Installs write to `~/.copilot/installed-plugins/` and apply across **every project on your machine**, not per repository.
- **Enterprise Governance**: Controlled in [[Copilot Managed Settings]] via `extraKnownMarketplaces` (with `autoUpdate`), `enabledPlugins` (`true` forces auto-install, `false` disables), and `strictKnownMarketplaces` (`[]` blocks all marketplaces).

## Enforcing a Company Baseline

- **Required Plugins**: Plugins set to `true` in `enabledPlugins` install automatically and users cannot disable them locally; `strictPluginOnlyCustomization` restricts selected customization categories to plugins and managed settings.
- **Supported Clients (as of 2026-12-02)**: VS Code, Copilot CLI, the Copilot app, JetBrains, and the cloud agent on GitHub Actions. Visual Studio is out of scope, and cloud sandbox sessions do not support these plugin keys.
- **Rollout Pattern**: A company marketplace (`.github/plugin/marketplace.json`) versions shared skills, agents, and integrations; managed settings select required plugins and approved sources; clients load the same baseline across projects. Local installation alone does not enforce a company baseline.
