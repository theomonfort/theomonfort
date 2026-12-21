---
title: MCP Server（Model Context Protocol）
titleEn: MCP Server
summary: MCP は AI モデルに対して追加の文脈を提供する方法である。
icon: /theomonfort/mcp.png
color: green
accent:
  text: text-gb-green
  border: border-gb-green
  glow: hover:shadow-neon-green
  shadow: shadow-neon-green
  hex: "#86efac"
order: 4
category: plan
related: ['agent-skills']
links:
  - label: MCP 公式（modelcontextprotocol.io）
    url: https://modelcontextprotocol.io/introduction
  - label: GitHub Docs — MCP
    url: https://docs.github.com/en/copilot/concepts/context/mcp
  - label: VS Code — MCP servers
    url: https://code.visualstudio.com/docs/agent-customization/mcp-servers
  - label: GitHub Docs - Copilot CLI MCP configuration
    url: https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference#mcp-server-configuration
  - label: GitHub 公式 MCP server
    url: https://github.com/github/github-mcp-server
  - label: GitHub Docs — Configure an MCP server allowlist (enterprise)
    url: https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-mcp-usage/configure-enterprise-allowlist
  - label: GitHub Docs — MCP server usage in your company
    url: https://docs.github.com/en/copilot/concepts/enterprise/mcp-management
  - label: GitHub Docs — MCP and the cloud agent
    url: https://docs.github.com/en/copilot/concepts/agents/cloud-agent/mcp-and-cloud-agent
  - group: 📖 公式ドキュメント
    label: Copilot connectors
    url: https://docs.github.com/en/copilot/concepts/customizations/copilot-connectors
  - group: 📖 公式ドキュメント
    label: 対応する Copilot connectors
    url: https://docs.github.com/en/copilot/reference/supported-connectors
  - group: 🔌 コネクターを探す
    label: Copilot カスタマイズページ
    url: https://github.com/copilot/customize
  - group: 📖 公式ドキュメント
    label: Copilot app で MCP Apps を使う
    url: https://docs.github.com/en/copilot/how-tos/github-copilot-app/customize-github-copilot-app#using-mcp-apps
  - group: 📖 公式ドキュメント
    label: MCP Apps 仕様（modelcontextprotocol.io）
    url: https://modelcontextprotocol.io/extensions/apps/overview
  - group: 🧪 デモ
    label: Excalidraw MCP server
    url: https://github.com/excalidraw/excalidraw-mcp#remote-recommended
  - group: 📰 発表
    label: "Copilot app の MCP Apps（パブリックプレビュー、2026-12-16）"
    url: https://github.blog/changelog/2026-12-16-mcp-apps-in-ghcp-app-public-preview/
  - group: 📰 発表
    label: "VS Code の Copilot connectors（パブリックプレビュー、2026-10-28）"
    url: https://github.blog/changelog/2026-10-28-github-copilot-in-vs-code-universe-releases#connect-services-with-copilot-connectors
  - group: 📰 発表
    label: "Enterprise managed settings での MCP allowlists（GA、2026-08-06）"
    url: https://github.blog/changelog/2026-08-06-mcp-allowlists-in-enterprise-managed-settings/
  - group: 📰 発表
    label: "Secret scanning with GitHub MCP Server is now GA (2026-05-05)"
    url: https://github.blog/changelog/2026-05-05-secret-scanning-with-github-mcp-server-is-now-generally-available
  - group: 📰 発表
    label: "Dependency scanning with GitHub MCP Server (public preview) (2026-05-05)"
    url: https://github.blog/changelog/2026-05-05-dependency-scanning-with-github-mcp-server-is-in-public-preview
---

## 一言で

<div class="hero-quote">

MCP は「Model Context Protocol」の略称で、AI モデルに対して追加の文脈や機能を提供するプロトコルである。

</div>

## 仕組み

**Copilot（VS Code / Copilot CLI 等）** の中で、**1 MCP Client ⇄ 1 MCP Server** の接続を作る。

<div class="mcp-diagram" role="img" aria-label="Copilot 内の 5 つの Client が stdio または HTTP で MCP Server と一対一で接続する。Server が外部ツールの API を呼び出し、結果を返す。">
<div class="mcp-flow">
<div class="mcp-host">
<div class="mcp-flow-heading"><strong>Copilot</strong><small>VS Code / Copilot CLI</small></div>
<div class="mcp-node">Client 1</div>
<div class="mcp-node">Client 2</div>
<div class="mcp-node">Client 3</div>
<div class="mcp-node">Client 4</div>
<div class="mcp-node">Client 5</div>
</div>
<div class="mcp-flow-heading"><small>接続方式</small></div>
<div class="mcp-flow-heading"><strong>MCP Servers</strong></div>
<div class="mcp-flow-heading"><small>API</small></div>
<div class="mcp-flow-heading"><strong>外部ツール</strong></div>
<div class="mcp-connection"><small>stdio</small><span>⇄</span></div><div class="mcp-node mcp-server">Work IQ</div><div class="mcp-connection">⇄</div><div class="mcp-node mcp-tool">Work IQ</div>
<div class="mcp-connection"><small>HTTP</small><span>⇄</span></div><div class="mcp-node mcp-server">GitHub</div><div class="mcp-connection">⇄</div><div class="mcp-node mcp-tool">GitHub</div>
<div class="mcp-connection"><small>stdio</small><span>⇄</span></div><div class="mcp-node mcp-server">Playwright</div><div class="mcp-connection">⇄</div><div class="mcp-node mcp-tool">Playwright</div>
<div class="mcp-connection"><small>stdio</small><span>⇄</span></div><div class="mcp-node mcp-server">Context7</div><div class="mcp-connection">⇄</div><div class="mcp-node mcp-tool">Context7</div>
<div class="mcp-connection"><small>stdio</small><span>⇄</span></div><div class="mcp-node mcp-server">Salesforce</div><div class="mcp-connection">⇄</div><div class="mcp-node mcp-tool">Salesforce</div>
</div>
</div>

## なぜ重要?

MCP がもたらす 3 つの価値：

<div class="ctl-widget ctl-compact ctl-tight">
<div class="ctl-list">
<details class="ctl-item" name="mcp-values">
<summary class="ctl-btn"><span class="ctl-icon" aria-hidden="true">🧩</span><span class="ctl-name">機能拡張</span><span class="ctl-when">外部ツールを操作</span><span class="ctl-toggle" aria-hidden="true"></span></summary>
<div class="ctl-body">
<p>Copilot を <strong>一つの起点</strong> にして、あらゆる外部ツールを操作できる。</p>
<ul><li>要件を読み書きする（<strong>Jira</strong>）</li><li>デザインを作る（<strong>Figma</strong>）</li><li>3D デザインを生成して印刷する（<strong>Blender</strong> + 3D プリンター）</li><li>メール・カレンダーを確認・編集する（<strong>Work IQ</strong>）</li><li>社内データベースに接続して分析する</li></ul>
</div>
</details>
<details class="ctl-item" name="mcp-values">
<summary class="ctl-btn"><span class="ctl-icon" aria-hidden="true">🔗</span><span class="ctl-name">ワークフローを統合</span><span class="ctl-when">複数システムを繋ぐ</span><span class="ctl-toggle" aria-hidden="true"></span></summary>
<div class="ctl-body"><p>個別ツールを繋ぐカスタム実装が不要になり、Copilot が <strong>複数システムを横断するハブ</strong> として機能する。</p></div>
</details>
<details class="ctl-item" name="mcp-values">
<summary class="ctl-btn"><span class="ctl-icon" aria-hidden="true">🌐</span><span class="ctl-name">広いエコシステム対応</span><span class="ctl-when">一度作れば、どこでも繋がる</span><span class="ctl-toggle" aria-hidden="true"></span></summary>
<div class="ctl-body"><p>MCP は <strong>オープンなプロトコル</strong> で、すでに <strong>事実上の標準</strong> になりつつあります。AI アシスタント、<strong>Visual Studio</strong> などの開発ツール、その他多くのアプリケーションが MCP をサポートしており、<strong>一度作れば、どこでも繋がる</strong>。コーディング統合との相性も抜群。</p></div>
</details>
</div>
</div>

## どこで動く?

<div class="split-image">
  <div class="split-text">

MCP サーバーの実行場所は **2 種類** あります。

1. **stdio 方式** では、VS Code が **ローカルマシン上で子プロセス** として MCP サーバーを起動します。
2. **HTTP 方式（SSE / streamable-http）** では、MCP サーバーが **クラウドやリモートサーバー上で稼働** し、VS Code は **クライアントとして接続するだけ** です。

用途やセキュリティ要件に応じて使い分けが可能です。

  </div>
  <div class="split-figure">
    <img src="/theomonfort/mcp-activity-monitor.png" alt="Activity Monitor showing local MCP server processes" />
    <figcaption>Activity Monitor で見ると、ローカル MCP サーバーが <code>npm exec</code> の <strong>子プロセス</strong> として動いているのが分かる</figcaption>
  </div>
</div>

## VS Code での設定 <a class="h2-doc" href="https://code.visualstudio.com/docs/agent-customization/mcp-servers" target="_blank" rel="noopener noreferrer">📖 Docs</a>

**Copilot ハーネス** で **Customizations → MCP Servers** を開きます。

**Workspace +**（User ではない）→ **HTTP** → サーバーの URL と ID を入力。信頼やサインインの確認に対応します。

<div class="setup-cards">
  <div class="setup-card">
    <div class="setup-card-head">
      <code>.mcp.json</code>
      <span class="setup-card-tag tag-cyan">▸ リポジトリ共有</span>
    </div>
    <p><strong>Workspace</strong>：repo のルートに保存し、トップレベルの <code>mcpServers</code> に設定。Git で共有するが、認証情報は含めない。</p>
  </div>
  <div class="setup-card">
    <div class="setup-card-head">
      <code>User</code>
      <span class="setup-card-tag tag-magenta">▸ 自分の PC のみ</span>
    </div>
    <p><strong>Global → Copilot Global</strong>：ワークスペース共通の個人設定。通常は <code>~/.copilot/mcp-config.json</code> に保存し、プロジェクトにはコミットしない。</p>
  </div>
</div>

> ⚠️ ルートへの保存には **`chat.mcp.workspaceRootConfig.enabled`**（Experimental）を有効化。Local 互換用の `.vscode/mcp.json` は `servers` を使い、追加画面では deprecated と表示されます。

## Copilot CLI で始める <a class="h2-doc" href="https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference#mcp-server-configuration" target="_blank" rel="noopener noreferrer">📖 Docs</a>

CLI も、フォルダーを信頼するとルートの **`.mcp.json`**（トップレベルは **`mcpServers`**）を読み込みます。`.vscode/mcp.json` から移行する場合は、ファイル名だけでなく `servers` を `mcpServers` に変更します。

```bash
# MCP server を追加
copilot mcp add <server-name>

# 既存サーバ一覧
copilot mcp list
```

GitHub 公式 MCP server は最初から接続済み。`gh` コマンドを叩く感覚で、AI が Issues / PRs / Actions / Code search を操作できる。

## <span class="mcp-connectors-title">Copilot connectors</span> <span class="mcp-connectors-links"><a class="h2-doc" href="https://docs.github.com/en/copilot/concepts/customizations/copilot-connectors" target="_blank" rel="noopener noreferrer">📖 Docs</a><a class="mcp-connectors-explore" href="https://github.com/copilot/customize" target="_blank" rel="noopener noreferrer">コネクターを探す ↗</a></span>

<div class="mcp-connectors">
<style>
.prose-akq .mcp-connectors{font:clamp(16px,1.3vw,20px)/1.35 var(--font-prose),sans-serif;color:var(--c-phosphor)}
.prose-akq .mcp-connectors p{margin:0}
.prose-akq .mcp-connectors .mcp-connectors-status{padding:2px 6px;border:1px solid var(--c-crt-amber);color:var(--c-crt-amber);font-size:14px}
.prose-akq .mcp-connectors .mcp-connectors-lead{margin-bottom:10px;font-size:1.1em}
.prose-akq .mcp-connectors .mcp-connectors-compare{margin:0;table-layout:fixed;font-size:1em}
.prose-akq .mcp-connectors .mcp-connectors-compare th{font-size:1em;letter-spacing:0}
.prose-akq .mcp-connectors-compare th:first-child{width:17%}
.prose-akq .mcp-connectors-compare th:nth-child(2){width:40%}
.prose-akq .mcp-connectors-compare :is(th,td):last-child{background:rgb(var(--rgb-gb-green) / 0.07)}
.prose-akq .mcp-connectors-find{margin-top:10px}
.prose-akq .mcp-connectors-find-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px}
.prose-akq .mcp-connectors .mcp-connectors-find h3{margin:0;font-size:1em;line-height:1.3;color:var(--c-gb-green)}
.prose-akq .mcp-connectors-locations{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:0}
.prose-akq .mcp-connectors-locations > div{padding-top:6px;border-top:1px solid rgb(var(--rgb-phosphor) / 0.13)}
.prose-akq .mcp-connectors-locations dt{margin-bottom:4px;font-weight:600;font-size:14px}
.prose-akq .mcp-connectors-locations dd{margin:0;color:var(--c-fg-body)}
.prose-akq > h2:has(.mcp-connectors-title){display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px}
.prose-akq .mcp-connectors-links{display:inline-flex;flex-wrap:wrap;align-items:center;gap:6px}
.prose-akq h2 .mcp-connectors-links .h2-doc{margin:0;font-size:14px}
.prose-akq h2 .mcp-connectors-explore{display:inline-flex;padding:.2em .5em;border:1px solid rgb(var(--rgb-gb-green) / 0.53);color:var(--c-gb-green);font-size:14px;font-weight:400;line-height:1.4;letter-spacing:0;text-decoration:none;white-space:nowrap}
.prose-akq h2 .mcp-connectors-explore:hover,.prose-akq h2 .mcp-connectors-explore:focus-visible{border-color:var(--c-gb-green);text-decoration:underline}
.prose-akq h2 .mcp-connectors-explore:focus-visible{outline:2px solid var(--c-gb-green);outline-offset:2px}
body.present-mode .playbook-detail:has(.mcp-connectors.akq-slide-active){padding-top:88px;padding-bottom:72px}
body.present-mode .prose-akq > h2:has(.mcp-connectors-title){margin:0 0 12px;font-size:clamp(28px,2.2vw,36px);line-height:1.2;letter-spacing:0}
body.present-mode .prose-akq > h2:has(.mcp-connectors-title)::before{top:.35em}
@media(max-height:720px){body.present-mode .mcp-connectors .mcp-connectors-compare :is(th,td){padding-top:.25em;padding-bottom:.25em}}
@media(max-width:767px){body.present-mode .playbook-detail:has(.mcp-connectors.akq-slide-active){padding-left:20px;padding-right:20px}}
@media(max-width:520px){.prose-akq .mcp-connectors-locations{grid-template-columns:1fr}.prose-akq .mcp-connectors-compare th:first-child{width:20%}.prose-akq .mcp-connectors-compare th:nth-child(2){width:38%}}
</style>
<p class="mcp-connectors-lead"><b>MCP は共通の規格。</b>コネクターは、GitHub が設定と認証を管理する、すぐ使える MCP 連携。</p>
<table class="compact-table mcp-connectors-compare">
<thead><tr><th scope="col">観点</th><th scope="col">MCP サーバー（手動設定）</th><th scope="col">Copilot connector</th></tr></thead>
<tbody>
<tr><th scope="row">何か</th><td>MCP でツールや文脈を提供</td><td>GitHub が検証した MCP 連携</td></tr>
<tr><th scope="row">設定</th><td>サーバーと認証を自分で設定</td><td>サービス選択 → 一度サインイン → アクセス承認</td></tr>
<tr><th scope="row">利用環境</th><td>設定した環境で利用</td><td>対応する Copilot 環境で再利用（GitHub Actions セッションを除く）</td></tr>
<tr><th scope="row">選択肢</th><td>独自／サードパーティ製</td><td>GitHub の対応カタログ</td></tr>
</tbody>
</table>
<div class="mcp-connectors-find">
<div class="mcp-connectors-find-head"><h3>どこで見つかる？</h3><span class="mcp-connectors-status">パブリックプレビュー</span></div>
<dl class="mcp-connectors-locations">
<div><dt>Web / cloud</dt><dd><a class="retro-link" href="https://github.com/copilot/customize" target="_blank" rel="noopener noreferrer">カスタマイズページ ↗</a></dd></div>
<div><dt>Copilot app</dt><dd>Customize → MCP → GitHub verified</dd></div>
<div><dt>CLI</dt><dd><code>/mcp</code> → Connectors</dd></div>
<div><dt>VS Code</dt><dd>Agents window → Customizations</dd></div>
</dl>
</div>
</div>

## MCP Apps <span class="mcp-apps-status">パブリックプレビュー</span> <a class="h2-doc" href="https://docs.github.com/en/copilot/how-tos/github-copilot-app/customize-github-copilot-app#using-mcp-apps" target="_blank" rel="noopener noreferrer">📖 Docs</a> <input type="checkbox" id="demo-mcp-apps" class="demo-toggle" /><label class="h2-demo" for="demo-mcp-apps">&#9658; DEMO</label>

<div class="demo-panel">
<label class="demo-scrim" for="demo-mcp-apps" aria-label="デモ手順を閉じる"></label>
<div class="demo-window" role="group" aria-label="デモ手順">
<div class="demo-head"><span class="demo-tag">DEMO</span><span class="demo-name">Excalidraw で図を描く</span><span class="demo-note">発表者専用</span><label class="demo-close" for="demo-mcp-apps" aria-label="閉じる">&#10005;</label></div>
<ol class="demo-steps">
<li><p class="demo-step-title">EXCALIDRAW を接続</p><p>Copilot app で <b>Customize → MCP</b> からカスタムサーバーを追加：<code class="demo-path">https://mcp.excalidraw.com/mcp</code>（HTTP、アカウント不要）。<a class="retro-link" href="https://github.com/excalidraw/excalidraw-mcp#remote-recommended" target="_blank" rel="noopener noreferrer">README ↗</a></p></li>
<li><p class="demo-step-title">設定を確認</p><p><b>Settings → Experimental → Sessions → MCP Apps</b> が ON であることを確認し、<b>新しいセッション</b> を開く。</p></li>
<li><p class="demo-step-title">依頼する</p><p><code class="demo-path">Excalidraw で GitHub のフローのアーキテクチャを描いて：開発者 → PR → GitHub Actions（テスト + Code Scanning）→ Copilot レビュー → マージ → デプロイ。</code></p></li>
<li><p class="demo-step-title">操作する</p><p>図が会話の中にライブで描かれる。<b>Open in side panel</b> で横に固定し、手でノードを動かす。続けて：<code class="demo-path">PR の前に push protection 付きの Secret Scanning を追加して。</code></p><p class="demo-out">同じ図がその場で更新される。チャットと UI を行き来できる。</p></li>
</ol>
</div>
</div>

<div class="mcp-apps">
<style>
.prose-akq .mcp-apps{font:clamp(16px,1.3vw,20px)/1.4 var(--font-prose),sans-serif;color:var(--c-phosphor)}
.prose-akq .mcp-apps p{margin:0}
.prose-akq .mcp-apps .mcp-apps-lead{margin-bottom:12px;font-size:1.1em}
.prose-akq .mcp-apps-compare{display:grid;grid-template-columns:1fr auto 1fr;gap:12px;align-items:stretch}
.prose-akq .mcp-apps-panel{display:flex;flex-direction:column;gap:8px;padding:10px 12px;border:1px dashed rgb(var(--rgb-phosphor) / 0.3);background:var(--c-bg-elevated)}
.prose-akq .mcp-apps-after{border:2px solid var(--c-gb-green);box-shadow:0 0 8px rgb(var(--rgb-gb-green) / 0.35)}
.prose-akq .mcp-apps .mcp-apps-tag{font-weight:600;color:var(--c-fg-muted)}
.prose-akq .mcp-apps-after .mcp-apps-tag{color:var(--c-gb-green)}
.prose-akq .mcp-apps .mcp-apps-json{margin:0;padding:8px 10px;flex:1;background:var(--c-code-bg);border:1px solid var(--c-code-border);color:var(--c-code-fg);font:14px/1.45 'IBM Plex Mono',monospace;white-space:pre;overflow:hidden}
.prose-akq .mcp-apps-ui{flex:1;display:flex;flex-direction:column;border:1px solid rgb(var(--rgb-gb-green) / 0.5);background:var(--c-bg-base)}
.prose-akq .mcp-apps-ui-bar{display:flex;justify-content:space-between;padding:3px 8px;border-bottom:1px solid rgb(var(--rgb-gb-green) / 0.4);font-size:13px;color:var(--c-gb-green)}
.prose-akq .mcp-apps-ui svg{display:block;width:100%;height:auto;flex:1}
.prose-akq .mcp-apps .mcp-apps-cap{font-size:.9em;color:var(--c-fg-body)}
.prose-akq .mcp-apps-arrow{align-self:center;font-size:28px;color:var(--c-gb-green)}
.prose-akq .mcp-apps-examples{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:12px 0 0}
.prose-akq .mcp-apps-examples > div{padding-top:6px;border-top:1px solid rgb(var(--rgb-phosphor) / 0.13)}
.prose-akq .mcp-apps-examples dt{margin-bottom:2px;font-weight:600}
.prose-akq .mcp-apps-examples dd{margin:0;color:var(--c-fg-body)}
.prose-akq .mcp-apps .mcp-apps-note{margin-top:10px;font-size:.9em;color:var(--c-fg-body)}
.prose-akq h2 .mcp-apps-status{display:inline-block;margin-left:.35em;padding:.15em .45em;border:1px solid var(--c-crt-amber);color:var(--c-crt-amber);font-size:14px;font-weight:400;line-height:1.4;letter-spacing:0;vertical-align:middle;white-space:nowrap}
body.present-mode .playbook-detail:has(.mcp-apps.akq-slide-active){padding-top:88px;padding-bottom:72px}
@media(max-width:640px){.prose-akq .mcp-apps-compare,.prose-akq .mcp-apps-examples{grid-template-columns:1fr}.prose-akq .mcp-apps-arrow{transform:rotate(90deg);justify-self:center}}
</style>
<p class="mcp-apps-lead"><b>ツールの結果が、テキストではなく操作できる UI として返ってくる。</b>グラフ、ダッシュボード、フォームを会話の中で直接使える。</p>
<div class="mcp-apps-compare">
<div class="mcp-apps-panel">
<p class="mcp-apps-tag">これまで：テキスト / JSON</p>
<pre class="mcp-apps-json">{ "metric": "p95_ms",
  "data": [
    { "day": "Mon", "value": 210 },
    { "day": "Tue", "value": 230 },
    { "day": "Wed", "value": 880 },
    { "day": "Thu", "value": 245 },
    { "day": "Fri", "value": 220 } ] }</pre>
<p class="mcp-apps-cap">Copilot が文章で要約。急上昇を見落としやすい。</p>
</div>
<div class="mcp-apps-arrow" aria-hidden="true">➜</div>
<div class="mcp-apps-panel mcp-apps-after">
<p class="mcp-apps-tag">MCP Apps：会話の中の UI</p>
<div class="mcp-apps-ui" role="img" aria-label="曜日ごとの p95 レイテンシを示す棒グラフ。水曜日が 880 ms に急上昇している。">
<div class="mcp-apps-ui-bar"><span>chart ▸ p95 latency (ms)</span><span>⤢ side panel</span></div>
<svg viewBox="0 0 360 146" aria-hidden="true">
<g font-family="IBM Plex Sans JP, sans-serif" font-size="13" fill="#e8f4ff">
<g stroke="#e8f4ff" stroke-opacity="0.18" stroke-dasharray="3 3"><line x1="48" y1="67" x2="352" y2="67"/><line x1="48" y1="14" x2="352" y2="14"/></g>
<g text-anchor="end" fill-opacity="0.75"><text x="42" y="124">0</text><text x="42" y="71">500</text><text x="42" y="18">1000</text></g>
<rect x="62.4" y="97.7" width="32" height="22.3" fill="#00f0ff" fill-opacity="0.75"/>
<rect x="123.2" y="95.6" width="32" height="24.4" fill="#00f0ff" fill-opacity="0.75"/>
<rect x="184" y="26.7" width="32" height="93.3" fill="#ffb000"/>
<rect x="244.8" y="94" width="32" height="26" fill="#00f0ff" fill-opacity="0.75"/>
<rect x="305.6" y="96.7" width="32" height="23.3" fill="#00f0ff" fill-opacity="0.75"/>
<text x="200" y="21" text-anchor="middle" fill="#ffb000" font-weight="600">880</text>
<g stroke="#9bbc0f" stroke-width="1.5"><line x1="48" y1="120" x2="352" y2="120"/><line x1="48" y1="10" x2="48" y2="120"/></g>
<g text-anchor="middle"><text x="78.4" y="138">Mon</text><text x="139.2" y="138">Tue</text><text x="200" y="138">Wed</text><text x="260.8" y="138">Thu</text><text x="321.6" y="138">Fri</text></g>
</g>
</svg>
</div>
<p class="mcp-apps-cap">ホバー、ズーム、フィルター。<b>Open in side panel</b> で横に固定。</p>
</div>
</div>
<dl class="mcp-apps-examples">
<div><dt>🐙 GitHub MCP server</dt><dd>PR 作成時に編集できる PR ビュー（タイトル、ブランチ、レビュアー）</dd></div>
<div><dt>✏️ Excalidraw</dt><dd>会話の中でアーキテクチャ図を描いて編集</dd></div>
<div><dt>🐶 Datadog</dt><dd>レイテンシのグラフやモニターを探索</dd></div>
</dl>
<p class="mcp-apps-note">Copilot app。追加設定は不要で、サーバーが MCP App を返すときに表示される。MCP App のないツールは従来どおり動作。</p>
</div>
