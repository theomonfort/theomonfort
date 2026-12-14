---
title: "Actions Cache & Artifacts"
group: "actions"
tags: ["actions", "cache", "artifacts", "security"]
aliases: ["cache-mode", "Actions Artifacts"]
---

Because [[Actions Runners]] destroy the VM after every job in [[GitHub Actions]], **Actions Cache & Artifacts** provide explicit, controlled ways to share files across steps and runs.

## Dependencies Cache & `cache-mode`

- **`actions/cache`**: Speeds up [[Workflows & Triggers]] by restoring package directories after the runner starts (also via `setup-node` / `setup-python` with `cache:`). 10 GB is included per repository on every plan, separate from artifacts and Packages. Entries unused for 7 days are evicted; at the limit, the least recently used go first. Admins can raise the limit; only usage above 10 GB is billed ($0.07/GB-month, hourly peak) under [[Actions Compute & Budgets]].
- **Least-privilege `cache-mode`**: Controls cache access at the workflow or job level (`read`, `write`, `write-only`, `none`), enforced across reusable workflows so untrusted events like `pull_request_target` default to `read` and avoid **cache poisoning**.

## Workflow Artifacts

- Uploads build outputs, Playwright failure traces, Cobertura XML reports for [[Quality Score & Coverage]], or scanner outputs for [[Third-Party SARIF]] so developers and reviewers can inspect results after the runner VM is gone.

## Cache vs Custom Image Snapshot

- **Cache**: Restores selected files after boot. The install step still runs, but faster. Cheap, on every plan, good for dependencies that change often (keyed on the lockfile).
- **Custom image (`snapshot:`)**: Bakes toolchains, system packages, SDKs, and browsers into the VM image of larger [[Actions Runners]], so jobs start ready. Good for slow, stable setup and one standard base across many repositories. Team and Enterprise Cloud only, with image storage and version-retention costs.
- **Combine them**: Snapshot for the stable base, cache for the changing dependencies. Both reduce billed minutes.
