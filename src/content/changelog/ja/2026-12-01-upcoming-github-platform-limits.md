---
title: "GitHub プラットフォームの新しい利用上限"
date: "2026-12-01"
summary: "2027 年 1 月 5 日から、Organization と Enterprise のユーザー数、チーム数、Organization 数にソフト上限とハード上限が適用されます。"
category: administration
status: "2027 年 1 月 5 日に適用開始"
source: "https://blog.github.com/changelog/2026-12-01-upcoming-github-platform-updates-to-protect-the-customer-experience/"
---

### 適用される上限

| 対象 | ソフト上限 | ハード上限 |
| --- | ---: | ---: |
| Organization あたりのユーザー数 | 25,000 | 50,000 |
| Organization あたりのチーム数 | 25,000 | 50,000 |
| Enterprise あたりの Organization 数 | 500 | 1,000 |
| Enterprise あたりのユーザー数 | 50,000 | 100,000 |

### 上限の仕組み

- **ソフト上限に近づいた場合**：管理者に製品内のバナーとメールでガイダンスが通知されます。
- **ハード上限に達した場合**：既存のリソースは削除されませんが、メンバー追加や Organization 作成など、利用数を増やす操作がブロックされる場合があります。
- **監査ログ**：ソフト上限とハード上限に達した記録が監査ログに残ります。
- **すでに上限を超えている場合**：現在の利用状況に応じたカスタム上限が割り当てられることがあります。影響を受ける顧客には、アカウントチームが利用継続に支障が出ないよう対応します。

この変更は GitHub.com の Free、Team、Enterprise Cloud プランと、データレジデンシー対応の ghe.com Enterprise Cloud に適用されます。GitHub Enterprise Server は対象外です。

[Enterprise と Organization の利用上限](https://docs.github.com/enterprise-cloud@latest/organizations/managing-organization-settings/organization-and-enterprise-account-limits)
