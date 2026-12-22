---
title: プラグイン
titleEn: Plugins
summary: スキル、エージェント、MCP 連携、フックをパッケージ化し、managed settings で承認済みプラグインを配布して必須化する。
icon: 🧩
color: green
order: 6.5
category: plan
related: ['agent-skills', 'custom-agent', 'mcp', 'governance', 'cli']
links:
  - group: 📖 公式ドキュメント
    label: プラグインについて
    url: https://docs.github.com/en/enterprise-cloud@latest/copilot/concepts/customizations/plugins
  - group: 📖 公式ドキュメント
    label: マーケットプレイスとプラグインの管理
    url: https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/administer-copilot/manage-for-enterprise/use-managed-settings/manage-plugin-marketplaces-and-plugins
  - group: 📖 公式ドキュメント
    label: Enterprise managed settings とクライアント対応
    url: https://docs.github.com/en/enterprise-cloud@latest/copilot/reference/enterprise-administrators/enterprise-managed-settings
  - group: 📖 公式ドキュメント
    label: Managed settings の配布
    url: https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/use-managed-settings/deploy-managed-settings
  - group: 📖 公式ドキュメント
    label: Agent Plugins 1.0、プラグインの作り方
    url: https://agent-plugins.org/plugin-authors/build-an-agent-plugin
  - group: 🌟 コミュニティ製プラグイン
    label: awesome-copilot のプラグインを探す
    url: https://awesome-copilot.github.com/plugins/
  - group: 🛠️ 参考実装
    label: agent-plugins-example、サンプルと移行ガイド
    url: https://github.com/agentplugins/agent-plugins-example
---

## 一言で

<div class="hero-quote">
  <p><strong>Plugins</strong> は、Copilot の機能を<strong>ひとつにまとめて再利用できるパッケージ</strong>。</p>
  <p>自分でツールキットを導入するか、managed settings で<strong>全社共通の必須構成</strong>を配布できる。</p>
</div>

## まとめて配布できるもの <a class="h2-doc" href="https://docs.github.com/en/enterprise-cloud@latest/copilot/concepts/customizations/plugins" target="_blank" rel="noopener noreferrer">📖 Docs</a>

スキル、MCP 連携、カスタムエージェント、フック、対話型 canvas をまとめて導入できる。利用できる構成要素はクライアントによって異なる。

- **設定を減らす:** 関連機能をまとめて導入。
- **チームで共有:** ツールや手順を複数プロジェクトへ。
- **既製品も自作も:** コミュニティ製を使うか自作。

**テスト構成例:** 実行スキル + レビューエージェント + テストレポート用 MCP。<br />
<a class="retro-link" href="https://github.com/github/awesome-copilot/blob/main/extensions/ai-credits-breakdown/README.md" target="_blank" rel="noopener noreferrer">AI Credits Breakdown ↗</a>: Copilot アプリの使用量を調べる対話型 canvas。

## プラグインの導入と利用 <a class="h2-doc" href="https://docs.github.com/en/enterprise-cloud@latest/copilot/concepts/customizations/plugins" target="_blank" rel="noopener noreferrer">📖 Docs</a>

**Copilot CLI** では、**`copilot-plugins`**（GitHub 公式）と **`awesome-copilot`**（コミュニティ）が標準で使える。

| コマンド | 用途 |
| --- | --- |
| 🔍 `copilot plugin marketplace browse awesome-copilot` | 一覧を見る |
| 📥 `copilot plugin install <name>@awesome-copilot` | 導入する |
| 📋 `copilot plugin list` | 導入済みを確認 |
| 🗑️ `copilot plugin uninstall <name>` | 削除する |

CLI での手動導入は**リポジトリ単位ではなくユーザー単位**。`~/.copilot/installed-plugins/` に入り、managed policy による制限が優先される。

## 全社プラグインを必須化 <a class="h2-doc" href="https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/administer-copilot/manage-for-enterprise/use-managed-settings/manage-plugin-marketplaces-and-plugins" target="_blank" rel="noopener noreferrer">📖 Docs</a>

**共通の managed policy を対応クライアントへ。** 必須プラグインは自動導入され、ユーザーはローカル設定で無効化できない。

| `managed-settings.json` のキー | 制御内容 |
| --- | --- |
| `extraKnownMarketplaces` | 社内カタログを追加。`autoUpdate` で更新を制御 |
| `enabledPlugins` | 必須化（`true`）/ 禁止（`false`） |
| `strictKnownMarketplaces` | 許可した配布元のみ。標準カタログも無効化 |
| `strictPluginOnlyCustomization` | 指定カテゴリをプラグイン / managed settings に限定 |

**対応（2026-12-02 時点）:** VS Code、CLI、Copilot アプリ、JetBrains、GitHub Actions 版クラウドエージェント。**Visual Studio は対象外。** クラウド sandbox はこれらのプラグイン設定に未対応。

## 全社配布の例 <a class="h2-doc" href="https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/use-managed-settings/deploy-managed-settings" target="_blank" rel="noopener noreferrer">📖 Docs</a> <input type="checkbox" id="demo-plugins-rollout" class="demo-toggle" /><label class="h2-demo" for="demo-plugins-rollout">&#9658; DEMO</label>

<div class="demo-panel">
<label class="demo-scrim" for="demo-plugins-rollout" aria-label="デモ手順を閉じる"></label>
<div class="demo-window" role="group" aria-label="デモ手順">
<div class="demo-head"><span class="demo-tag">DEMO</span><span class="demo-name">Managed plugin rollout</span><span class="demo-note">発表者専用</span><label class="demo-close" for="demo-plugins-rollout" aria-label="閉じる">&#10005;</label></div>
<ol class="demo-steps">
<li>
<p class="demo-step-title">全社ポリシーを開く</p>
<p><a href="https://github.com/irl-odyssey/.github-private/blob/main/copilot/managed-settings.json" target="_blank" rel="noopener noreferrer">irl-odyssey/.github-private: managed-settings.json ↗</a>（非公開、アクセス権が必要）。</p>
<p><code class="demo-path">extraKnownMarketplaces</code> と <code class="demo-path">enabledPlugins</code> の必須プラグインを確認する。ファイルを開くだけでは設定は有効にならない。</p>
</li>
<li>
<p class="demo-step-title">プラグインの中身を確認</p>
<p><a href="https://github.com/irl-odyssey/theo-plugin-marketplace" target="_blank" rel="noopener noreferrer">irl-odyssey/theo-plugin-marketplace ↗</a>（非公開、アクセス権が必要）。</p>
<p><code class="demo-path">.github/plugin/marketplace.json</code> から必須プラグインの配布元をたどり、マニフェストとスキルを開く。<code class="demo-path">plugin-name@marketplace-name</code> がポリシーと一致することを確認。</p>
</li>
<li>
<p class="demo-step-title">制限の意味を示す</p>
<p><code class="demo-path">strictKnownMarketplaces</code> の許可リスト、<code class="demo-path">autoUpdate</code> の更新設定、<code class="demo-path">strictPluginOnlyCustomization</code> の対象カテゴリを示す。</p>
<p class="demo-out">制限するのはカスタマイズの配布元。モデルがすべての指示に従う保証ではない。</p>
</li>
<li>
<p class="demo-step-title">Managed settings を読み込む</p>
<p>前提: 管理者が対象 Enterprise / Organization にポリシーを配布済み。両方の非公開リポジトリを読める対象アカウントでサインインし、対応クライアント（例: Copilot CLI）を再起動する。</p>
<p><code class="demo-cmd">copilot plugin list</code> で必須構成を確認する。</p>
</li>
<li>
<p class="demo-step-title">必須化を確認</p>
<p>必須プラグインが有効で、ローカル設定から無効化できないことを確認。VS Code では Chat: Open Customizations から確認する。</p>
<p class="demo-out">表示されない場合はアカウント / 適用範囲、アクセス権、クライアント対応、ポリシー更新を確認。有効と断言しない。Visual Studio とクラウド sandbox はデモ対象外。</p>
</li>
</ol>
</div>
</div>

**パッケージ化し、中央から配布し、クライアントで確認する。**

| レイヤー | 役割 |
| --- | --- |
| 社内マーケットプレイス | 共通スキル、エージェント、連携をバージョン管理 / レビュー |
| Managed settings | 必須プラグインと承認済み配布元を指定 |
| 対応クライアント | プロジェクトをまたいで同じ必須構成を読み込む |

デモは**非公開の社内ポリシーとマーケットプレイス**を使用（アクセス権が必要）。ローカル導入だけでは全社の必須構成にはならない。

## チームの既定プラグインを設定 <a class="h2-doc" href="https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-organization/configure-plugins-for-organization-teams" target="_blank" rel="noopener noreferrer">📖 Docs</a>

**プラグインを必須にせず、チームで同じ初期設定を共有できる。**

- **設定:** チームのメンテナーまたは Organization オーナーが **Teams → 対象チーム → Customize Copilot** でプラグインを個別に選ぶ。マーケットプレイスの追加だけでは有効にならない。
- **対象:** Organization チームの直接のメンバーのみ。子チームには継承されない。Copilot Business / Enterprise の VS Code、Copilot CLI、Copilot アプリで利用可能。
- **ポリシーが優先:** メンバーはチームの既定プラグインを無効にできる。ただし、必須 / ブロック対象のプラグインと許可するマーケットプレイスは、Organization / Enterprise のポリシーが決める。

<a class="retro-link" href="https://github.com/orgs/octodemo/teams/theo-team/copilot" target="_blank" rel="noopener noreferrer">デモを開く: octodemo → theo-team → Customize Copilot ↗</a>
