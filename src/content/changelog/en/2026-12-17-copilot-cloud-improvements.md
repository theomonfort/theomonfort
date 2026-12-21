---
title: "Copilot in the cloud: terminal, port forwarding, computer use, and dotfiles"
date: "2026-12-17"
summary: "File access, a terminal, port forwarding, and Tailscale connectivity for cloud sandboxes are generally available. Cloud sessions now support computer use, and your personal skills, custom agents, and custom instructions can sync from a dotfiles repository."
category: copilot
status: "Generally available / Released"
source: "https://github.blog/changelog/2026-12-15-new-ways-to-build-and-test-with-copilot-in-the-cloud/"
---

### What's new

- **File browser (generally available)**: browse files in Copilot's cloud sandbox, upload input files, and download its work. Available in the Copilot App, VS Code, and github.com.
- **Terminal (generally available)**: run commands, tests, and investigations in the same environment Copilot uses. On github.com use Open workbench → New workbench tab → Terminal, on GitHub Mobile tap ... → Terminal, and in the Copilot App use Toggle panel → Terminal.
- **Port forwarding (generally available)**: open web apps and APIs running in the sandbox from your own device. The URL is private: only you can open it after signing in with GitHub. Rolling out in phases during December to all plans, including GHE.com with data residency.
- **Tailscale connectivity (generally available)**: add a `COPILOT_TAILSCALE_AUTH_KEY` Agents secret at the repository or organization level so Copilot can reach private package registries and staging environments. Use Tailscale grants to scope access.
- **Computer use in cloud sessions**: Copilot can drive desktop apps and the preinstalled browser in its sandbox, then share screenshots and videos. Available in the Copilot App, VS Code, github.com, and GitHub Mobile.
- **Sync customizations with dotfiles**: a `.copilot` directory in your dotfiles repository (same layout as your local `~/.copilot`) brings personal skills, custom agents, and custom instructions to every cloud session. Select the repository in [Copilot in the cloud settings](https://github.com/settings/copilot/coding_agent) and enable Sync your customizations to the cloud. Available on github.com and GHEC, coming to GHES 3.25.

[Computer use announcement](https://github.blog/changelog/2026-12-15-github-copilot-computer-use-available-on-linux-and-in-the-cloud-select-an-option/) / [Dotfiles announcement](https://github.blog/changelog/2026-12-17-sync-your-copilot-customizations-to-the-cloud-with-dotfiles/) / [Personalize cloud sessions](https://docs.github.com/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/personalize-cloud-sessions#enabling-dotfiles-for-your-cloud-sessions)
