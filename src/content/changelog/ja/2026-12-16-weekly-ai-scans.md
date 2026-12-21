---
title: "リポジトリの AI Scan を毎週自動実行"
date: "2026-12-16"
summary: "デフォルトブランチで AI Scan を毎週実行するように設定できます。"
category: security
status: "パブリックプレビュー"
source: "https://github.blog/changelog/2026-12-16-code-scanning-automatic-triggers-for-full-repo-ai-scans-public-preview/"
---

### 覚えておきたいこと

- **設定**：AI Scan for repositories を有効にすると、リポジトリ管理者とセキュリティマネージャーはリポジトリ設定で **Weekly scan** をオンにできます。[REST API](https://docs.github.com/rest/code-scanning/code-scanning?apiVersion=2026-03-10#update-ai-scan-enablement-for-a-repository) の `scheduled_repository_scan` でも設定できます。
- **実行タイミング**：初回はすぐに実行されない場合があります。初回の完了後は毎週同じ曜日と時刻に実行されます。手動スキャンでスケジュールは変わりませんが、予定時刻に手動スキャンが実行中の場合、その週の定期スキャンはスキップされます。
- **対象プランとコスト**：GitHub Team と GitHub Enterprise Cloud でパブリックプレビューとして利用できます。GitHub Enterprise Server は対象外です。定期実行と手動実行のどちらも、Code Security AI credits と GitHub ホストランナーの GitHub Actions 実行時間を消費します。
