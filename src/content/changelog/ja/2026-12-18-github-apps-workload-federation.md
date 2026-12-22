---
title: "Actions ワークフローから秘密鍵なしで GitHub App として認証"
date: "2026-12-18"
summary: "信頼された Actions ワークフローは、秘密鍵を保存せずに OIDC トークンを GitHub App のインストールアクセストークンに交換できます。"
category: actions
status: "パブリックプレビュー"
source: "https://github.blog/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials/"
---

ワークフローでは、同じ Organization 内の別のリポジトリなど、`GITHUB_TOKEN` ではアクセスできないリソースにアクセスするために GitHub App を使います。

### 以前：Actions secrets に秘密鍵を保存

```mermaid
sequenceDiagram
    participant Admin as 管理者
    participant App as GitHub App X<br/>（設定）
    participant Secrets as Actions secrets
    participant WF as ワークフロー<br/>（repo A）
    participant GH as GitHub
    participant B as repo B

    Note over Admin,Secrets: 準備（初回のみ）
    Admin->>App: Appをorgにインストール、<br/>権限 = repo B 読み取り
    Admin->>App: 秘密鍵（.pem）を生成
    Admin->>Secrets: 秘密鍵を手動で登録

    Note over WF,B: 毎回の実行
    WF->>Secrets: 秘密鍵を読み込む
    WF->>GH: 秘密鍵で署名したJWTで<br/>「App Xです」と名乗る
    GH->>App: 公開鍵と権限を参照
    GH->>GH: 署名は正しい？
    GH-->>WF: インストール<br/>アクセストークン（1時間）
    WF->>B: トークンで読み取り
```

- GitHub Appの秘密鍵（.pem）を手動でActions secretsに登録し、定期的にローテーションする必要がありました。
- この秘密鍵を持っていれば、誰でも、どこからでも、期限なくAppになりすましてトークンを発行できました。

### これから：OIDC と Workload federation policy

```mermaid
sequenceDiagram
    participant Admin as 管理者
    participant App as GitHub App X<br/>（設定）
    participant WF as ワークフロー<br/>（repo A）
    participant OIDC as GitHub OIDC
    participant GH as GitHub
    participant B as repo B

    Note over Admin,App: 準備（初回のみ）
    Admin->>App: Appをorgにインストール、<br/>権限 = repo B 読み取り
    Admin->>App: Federation policyを作成：<br/>deploy.yml、repo A、main、push

    Note over WF,B: 毎回の実行
    WF->>OIDC: IDトークンを要求
    OIDC-->>WF: 署名済みトークン<br/>「deploy.yml、repo A、main、push」
    WF->>GH: App Xのトークンを要求、<br/>IDトークンを提示
    GH->>App: Policyと権限を参照
    GH->>GH: Policyに一致する？
    GH-->>WF: 一致：インストール<br/>アクセストークン（1時間）
    WF->>B: トークンで読み取り
```

- GitHub AppにWorkload federation policy（リポジトリ、ワークフローファイル、ブランチ、イベント）を登録するだけです。
- 保存する秘密鍵はもう不要です。
- 発行されるトークンは短命です（OIDCトークンは数分、インストールアクセストークンは最大1時間）。

### 設定方法とプレビューの対象

`actions/create-github-app-token@v3`（固定する場合は v3.5.0 以降）を使い、`client-id` を指定して `private-key` は省きます。`id-token: write` に加え、`contents: read` などジョブに必要な権限も付与します。詳しくは[設定ガイド](https://docs.github.com/ja/actions/how-tos/secure-your-work/security-harden-deployments/workload-federation-in-github-apps)を参照してください。

ポリシーは Organization のオーナーまたは App の管理者が作成します。

※現在パブリックプレビューで、Organization所有のプライベートなGitHub Appと、同じOrganization内のワークフローのみが対象です（App は所有元の Organization にのみインストール可能）。発行元は GitHub Actions のみです。App ごとに最大10件のポリシーを設定でき、各ポリシーは1つのリポジトリの1つのブランチにある1つのワークフローファイルに適用されます。
