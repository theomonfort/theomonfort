---
title: GitHub App
titleEn: GitHub App
summary: 個人ではなく Organization に属する bot。イベントに反応し、細かい権限で動き、Dependabot などのツールを支える。Actions ワークフローから秘密鍵なしで使える Workload federation（パブリックプレビュー）も紹介。
icon: 🧩
color: green
order: 19.8
category: operate
related: ['operational-tools', 'github-actions', 'governance']
links:
  - group: 📖 公式ドキュメント
    label: About GitHub Apps
    url: https://docs.github.com/ja/apps/overview
  - group: 📖 公式ドキュメント
    label: Workload federation in GitHub Apps
    url: https://docs.github.com/ja/actions/how-tos/secure-your-work/security-harden-deployments/workload-federation-in-github-apps
  - group: 📖 公式ドキュメント
    label: actions/create-github-app-token
    url: https://github.com/actions/create-github-app-token
  - group: 📰 Recent Changelog
    label: GitHub Apps now trust Actions workflows as credentials
    url: https://github.blog/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials/
---

## 一言で

<div class="hero-quote hero-quote-green">
  <p>
    <strong>GitHub App</strong> は、個人ではなく <strong>Organization に属する bot</strong>。
  </p>
  <p>
    <strong>イベントに反応</strong>し、<strong>必要な権限だけ</strong>で GitHub を操作する。メンバーが退職しても動き続ける。
  </p>
</div>

## GitHub App でできること <a class="h2-doc" href="https://docs.github.com/ja/apps/creating-github-apps/about-creating-github-apps/deciding-when-to-build-a-github-app" target="_blank" rel="noopener noreferrer">📖 Docs</a>

<div class="app-cards">
<div class="app-card"><span class="app-card-icon" aria-hidden="true">🤖</span><b>個人に紐づかない</b><p>ライセンスを消費せず、インストールした人が退職しても動き続ける。自動化には PAT より推奨。</p></div>
<div class="app-card"><span class="app-card-icon" aria-hidden="true">🔐</span><b>きめ細かい権限</b><p>要求した権限（例：コンテンツの読み取りのみ）だけを、インストール時に選んだリポジトリにだけ持つ。</p></div>
<div class="app-card"><span class="app-card-icon" aria-hidden="true">📡</span><b>Webhook を内蔵</b><p>アクセスできる全リポジトリのイベント（push、PR、Issue、ワークフロー実行）を受け取り、処理する。</p></div>
<div class="app-card"><span class="app-card-icon" aria-hidden="true">✅</span><b>Check run</b><p>Check run を作成できるのは GitHub App だけ。注釈は PR 上に表示される。</p></div>
<div class="app-card"><span class="app-card-icon" aria-hidden="true">👤</span><b>ユーザーの代理で動く</b><p>ユーザーアクセストークンでは、App とユーザーの両方に許可された操作だけができる。</p></div>
<div class="app-card"><span class="app-card-icon" aria-hidden="true">📈</span><b>スケールするレート制限</b><p>1時間あたり5,000リクエストから、リポジトリ数とユーザー数に応じて最大12,500まで増える。GitHub Enterprise Cloud では15,000（2026-12-21 時点）。</p></div>
</div>

## GitHub App はどこで使われているか <a class="h2-doc" href="https://docs.github.com/ja/apps/using-github-apps/about-using-github-apps" target="_blank" rel="noopener noreferrer">📖 Docs</a>

<div class="app-where">
<div class="app-col">
<p class="app-col-title">インストール範囲</p>
<div class="app-card"><span class="app-card-icon" aria-hidden="true">🏢</span><b>プライベート App</b><p>所有するアカウントにのみインストール可能。社内の自動化向け。</p></div>
<div class="app-card"><span class="app-card-icon" aria-hidden="true">🌐</span><b>パブリック App</b><p>どの Organization でもリポジトリを選んでインストールできる。GitHub Marketplace にも掲載できる。</p></div>
<p class="app-tip"><code>GITHUB_TOKEN</code> は自身のリポジトリ専用。別のリポジトリには独自の App を使う（次のスライド）。</p>
</div>
<div class="app-col">
<p class="app-col-title">おそらく既に使っている GitHub App</p>
<div class="app-examples">
<div class="app-card"><span class="app-card-icon" aria-hidden="true">🛡️</span><b>Dependabot</b><p>依存関係の更新 PR を作成。</p></div>
<div class="app-card"><span class="app-card-icon" aria-hidden="true">🔄</span><b>Renovate</b><p>依存関係の自動更新。</p></div>
<div class="app-card"><span class="app-card-icon" aria-hidden="true">💬</span><b>Slack / Teams for GitHub</b><p>チャットから通知と操作。</p></div>
<div class="app-card"><span class="app-card-icon" aria-hidden="true">⚙️</span><b>GitHub Actions</b><p>Actions を有効にするとリポジトリに App がインストールされる。<code>GITHUB_TOKEN</code> はその App のインストールアクセストークン。</p></div>
</div>
</div>
</div>

## Actions から秘密鍵なしで認証 <a class="h2-doc" href="https://docs.github.com/ja/actions/how-tos/secure-your-work/security-harden-deployments/workload-federation-in-github-apps" target="_blank" rel="noopener noreferrer">📖 Docs</a>

<div class="flow-switch">
<input type="radio" name="gh-app-flow" id="gh-app-flow-before" class="flow-radio flow-radio-before" checked />
<input type="radio" name="gh-app-flow" id="gh-app-flow-after" class="flow-radio flow-radio-after" />
<div class="flow-bar"><div class="flow-tabs" role="group" aria-label="表示する図"><label for="gh-app-flow-before">以前</label><label for="gh-app-flow-after">これから<span class="flow-badge">パブリックプレビュー 2026/12/18</span></label></div></div>
<div class="flow-panels">
<div class="flow-panel flow-panel-before">
<div class="seq-scroll">
<div class="seq" role="img" aria-label="以前の認証フロー" style="--seq-n:6">
<div class="seq-actor" style="grid-row:1;grid-column:1/3">管理者</div>
<div class="seq-actor" style="grid-row:1;grid-column:3/5">GitHub App X<br>（設定）</div>
<div class="seq-actor" style="grid-row:1;grid-column:5/7">Actions<br>secrets</div>
<div class="seq-actor" style="grid-row:1;grid-column:7/9">ワークフロー<br>（repo A）</div>
<div class="seq-actor" style="grid-row:1;grid-column:9/11">GitHub</div>
<div class="seq-actor" style="grid-row:1;grid-column:11/13">repo B</div>
<div class="seq-note" style="grid-row:2;grid-column:1/7">準備（初回のみ）</div>
<div class="seq-msg seq-wrap seq-r" style="grid-row:3;grid-column:1/5;--seq-k:4"><span>Appをorgにインストール、権限 = repo B 読み取り</span></div>
<div class="seq-msg seq-wrap seq-r" style="grid-row:4;grid-column:1/5;--seq-k:4"><span>秘密鍵（.pem）を生成</span></div>
<div class="seq-msg seq-wrap seq-r" style="grid-row:5;grid-column:1/7;--seq-k:6"><span>秘密鍵を手動で登録</span></div>
<div class="seq-note" style="grid-row:6;grid-column:7/13">毎回の実行</div>
<div class="seq-msg seq-l" style="grid-row:7;grid-column:5/9;--seq-k:4"><span>秘密鍵を読み込む</span></div>
<div class="seq-msg seq-r" style="grid-row:8;grid-column:7/11;--seq-k:4"><span>秘密鍵で署名したJWTで「App Xです」と名乗る</span></div>
<div class="seq-msg seq-l" style="grid-row:9;grid-column:3/11;--seq-k:8"><span>公開鍵と権限を参照</span></div>
<div class="seq-msg seq-self" style="grid-row:10;grid-column:9/13"><span>署名は正しい？</span></div>
<div class="seq-msg seq-l seq-ret" style="grid-row:11;grid-column:7/11;--seq-k:4"><span>インストールアクセストークン（1時間）</span></div>
<div class="seq-msg seq-r" style="grid-row:12;grid-column:7/13;--seq-k:6"><span>トークンで読み取り</span></div>
</div>
</div>

<div class="flow-notes">

- GitHub Appの秘密鍵（.pem）を手動でActions secretsに登録し、定期的にローテーションする必要がありました。
- この秘密鍵を持っていれば、誰でも、どこからでも、期限なくAppになりすましてトークンを発行できました。

</div>
</div>
<div class="flow-panel flow-panel-after">
<div class="seq-scroll">
<div class="seq" role="img" aria-label="これからの認証フロー" style="--seq-n:6">
<div class="seq-actor" style="grid-row:1;grid-column:1/3">管理者</div>
<div class="seq-actor" style="grid-row:1;grid-column:3/5">GitHub App X<br>（設定）</div>
<div class="seq-actor" style="grid-row:1;grid-column:5/7">ワークフロー<br>（repo A）</div>
<div class="seq-actor" style="grid-row:1;grid-column:7/9">GitHub<br>OIDC</div>
<div class="seq-actor" style="grid-row:1;grid-column:9/11">GitHub</div>
<div class="seq-actor" style="grid-row:1;grid-column:11/13">repo B</div>
<div class="seq-note" style="grid-row:2;grid-column:1/5">準備（初回のみ）</div>
<div class="seq-msg seq-wrap seq-r" style="grid-row:3;grid-column:1/5;--seq-k:4"><span>Appをorgにインストール、権限 = repo B 読み取り</span></div>
<div class="seq-msg seq-wrap seq-r" style="grid-row:4;grid-column:1/5;--seq-k:4"><span>Federation policyを作成：deploy.yml、repo A、main、push</span></div>
<div class="seq-note" style="grid-row:5;grid-column:5/13">毎回の実行</div>
<div class="seq-msg seq-r" style="grid-row:6;grid-column:5/9;--seq-k:4"><span>IDトークンを要求</span></div>
<div class="seq-msg seq-l seq-ret" style="grid-row:7;grid-column:5/9;--seq-k:4"><span>署名済みトークン「deploy.yml、repo A、main、push」</span></div>
<div class="seq-msg seq-r" style="grid-row:8;grid-column:5/11;--seq-k:6"><span>App Xのトークンを要求、IDトークンを提示</span></div>
<div class="seq-msg seq-l" style="grid-row:9;grid-column:3/11;--seq-k:8"><span>Policyと権限を参照</span></div>
<div class="seq-msg seq-self" style="grid-row:10;grid-column:9/13"><span>Policyに一致する？</span></div>
<div class="seq-msg seq-l seq-ret" style="grid-row:11;grid-column:5/11;--seq-k:6"><span>一致：インストールアクセストークン（1時間）</span></div>
<div class="seq-msg seq-r" style="grid-row:12;grid-column:5/13;--seq-k:8"><span>トークンで読み取り</span></div>
</div>
</div>

<div class="flow-notes">

- GitHub AppにWorkload federation policy（リポジトリ、ワークフローファイル、ブランチ、イベント）を登録するだけです。
- 保存する秘密鍵はもう不要です。
- 発行されるトークンは短命です（OIDCトークンは数分、インストールアクセストークンは最大1時間）。

</div>
</div>
</div>
</div>
