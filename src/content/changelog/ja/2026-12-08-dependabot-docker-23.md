---
title: "セルフホストランナーの Dependabot に Docker 23 以上が必要に"
date: "2026-12-08"
summary: "2027年2月1日から、Docker Engine 23.0.0 未満のセルフホストランナーでは Dependabot のジョブが失敗します。"
category: security
status: "2027年2月1日に変更"
source: "https://blog.github.com/changelog/2026-12-08-dependabot-will-require-docker-v23-or-higher-ga/"
---

### 覚えておきたいこと

- **変更内容**：**2027年2月1日**から、Docker を使うセルフホストランナー上の Dependabot updates には **Docker Engine 23.0.0 以上**（2023年2月リリース）が必要です。古いバージョンではジョブが失敗します。
- **エアギャップ環境**：エアギャップ環境向けに Dependabot のイメージを手動で pull している場合、そのマシンにも Docker 23.0.0 以上が必要です。
- **Actions Runner Controller**：`dind` モードでは `docker:dind` イメージのバージョンを確認してください。chart の既定（タグ固定なし）はすでに要件を満たしています。
- **今やること**：セルフホストランナーの Docker Engine のバージョンを確認し、期限までにアップグレードしてください。

[Dependabot のセルフホストランナー要件](https://docs.github.com/code-security/reference/supply-chain-security/dependabot-on-actions#requirements-for-using-dependabot-with-self-hosted-runners) / [GHES：Dependabot updates 用のランナー](https://docs.github.com/enterprise-server@latest/admin/managing-github-actions-for-your-enterprise/enabling-github-actions-for-github-enterprise-server/managing-self-hosted-runners-for-dependabot-updates)
