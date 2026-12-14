---
title: "Dependabot on self-hosted runners will require Docker 23+"
date: "2026-12-08"
summary: "Starting February 1, 2027, Dependabot jobs on self-hosted runners with Docker Engine older than 23.0.0 will fail."
category: security
status: "Change on February 1, 2027"
source: "https://blog.github.com/changelog/2026-12-08-dependabot-will-require-docker-v23-or-higher-ga/"
---

### Key takeaways

- **The change**: From **February 1, 2027**, Dependabot updates on self-hosted runners using Docker require **Docker Engine 23.0.0 or higher** (released February 2023). Jobs on older versions will fail.
- **Air-gapped setups**: If you manually pull Dependabot images for an air-gapped instance, that machine also needs Docker 23.0.0+.
- **Actions Runner Controller**: In `dind` mode, check your `docker:dind` image version. The chart's default unpinned tag already meets the requirement.
- **What to do now**: Check the Docker Engine version on your self-hosted runners and upgrade before the deadline.

[Self-hosted runner requirements for Dependabot](https://docs.github.com/code-security/reference/supply-chain-security/dependabot-on-actions#requirements-for-using-dependabot-with-self-hosted-runners) / [GHES: runners for Dependabot updates](https://docs.github.com/enterprise-server@latest/admin/managing-github-actions-for-your-enterprise/enabling-github-actions-for-github-enterprise-server/managing-self-hosted-runners-for-dependabot-updates)
