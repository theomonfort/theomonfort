---
title: "Git Infrastructure & Scale"
group: "intro"
tags: ["infrastructure", "git", "azure", "monorepo", "scale", "platform"]
---

**Git Infrastructure & Scale** covers [[GitHub]]'s 2026 compute, storage, network, and core Git engine investments designed to sustain thousands of concurrent coding agents operating on shared repositories.

## Capacity Added in 2026

| Infrastructure Layer | 2026 Expansion | Purpose |
| --- | --- | --- |
| **Compute** | **+4M CPU cores** | Powering Actions runners, cloud sandboxes, and agent workloads |
| **Storage** | **+160 PB** high-speed storage | Low-latency Git object stores, caches, and package registries |
| **Network** | **+50 Tb/s** network capacity | High-throughput clone, fetch, push, and artifact transfer |

## Rearchitecting Git for "Angry Agents"

- **New Git Storage Architecture**: Git objects are stored in Azure Blob Storage, and branch updates are coordinated per branch instead of locking the entire repository, so pushes to different branches run in parallel.
- **Agent-Scale Benchmarks**: Up to **35x higher write throughput** in internal benchmarks; a stress test reached **7,200 pushes per second from 5,000 agents** on a single repository, matching the exponential growth recorded in [[Octoverse & Agent Era Metrics]].
- **Rollout (as of 2026-11-05)**: Limited private preview, with broader rollout planned for **early 2027** under the Universe 2026 [[Scale Pillar]], alongside [[Agent HQ & Agent Teams]].
