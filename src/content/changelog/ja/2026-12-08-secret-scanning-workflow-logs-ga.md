---
title: "Actions ワークフローログの Secret scanning が一般提供に"
date: "2026-12-08"
summary: "GitHub Actions のワークフローログにマスクされずに残った、対応する provider の secret をアラートとして検出します。"
category: security
status: "一般提供"
source: "https://blog.github.com/changelog/2026-12-08-secret-scanning-alerts-for-github-actions-workflow-logs/"
---

### 覚えておきたいこと

- **何をするか**：ワークフローの実行が完了すると、ログを対応する provider のパターンでスキャンし、リポジトリにアラートを作成します。`location:actions-logs` で絞り込めます。
- **マスクとアラートの違い**：Actions はもともと、ジョブの secret、`GITHUB_TOKEN`、`add-mask` の値、GitHub PAT や npm トークンなどの既知の形式をマスクします。マスクされた値はアラートになりません。マスクされずに残った対応 secret がアラートの対象です。
- **アラートの後**：アラートはログから認証情報を削除しません。認証情報をローテーションし、同じワークフローの他の実行も確認してください。
- **制限**：有効化後に完了した実行だけが対象です。generic / custom / AI 検出パターンは対象外です。private / internal リポジトリでは、ワークフローごとに secret type あたり最大 10 件（クローズ済みも含む）です。
- **有効化**：Secret Protection または GitHub Advanced Security を持つ GHEC が対象です。Enterprise owner が **Policies → Advanced Security → Secret scanning for Actions workflow logs** で全リポジトリを **Enabled** にします。既定ではオフで、public リポジトリの無料 secret scanning には含まれません。

[Docs：Secrets detected in GitHub Actions workflow logs](https://docs.github.com/enterprise-cloud@latest/code-security/concepts/secret-security/secret-scanning#secrets-detected-in-github-actions-workflow-logs) / [Playbook：Secret scanning（スライド 3）](https://theomonfort.github.io/theomonfort/playbook/secret-scanning/?present=1&slide=3)
