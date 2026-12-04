---
title: "AI Scan"
group: "secure"
tags: ["sast", "ai", "prompt-injection", "scanning"]
aliases: ["AI Scanning"]
---

**AI Scan** extends [[Code Scanning]] (under a [[Code Security]] license) to languages, frameworks, and AI threat classes that deterministic [[CodeQL]] queries do not cover.

## Three Modes

1. **AI scan for pull requests** (GA): Automatically analyzes PR diffs written in languages outside CodeQL support (such as PHP, Bash, HCL/Terraform, or Dev Container Dockerfiles) or unsupported frameworks in supported languages.
2. **AI scan for repositories** (Public Preview): On-demand scan of agent-selected default-branch code in **any language** (e.g. Bicep), triggered from the Security tab by admins or security managers, or for up to 20 repositories at once from the organization code scanning alerts page. Each repository scan is capped at **30 minutes / 150,000 AI credits** (as of 2026-11-26).
3. **AI scan for AI apps and agents** (Public Preview): Inspects PRs that wire LLM prompts, tool calls, or external data sources to detect **indirect prompt injection** paths before merge.
