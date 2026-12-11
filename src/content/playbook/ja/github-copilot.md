---
title: GitHub Copilot
titleEn: GitHub Copilot
summary: 世界で最も活用されている AI 開発ツール。SDLC 全体を AI で支える開発者プラットフォーム。
icon: /theomonfort/github-copilot-white-icon.svg
color: cyan
accent:
  text: text-neon-cyan
  border: border-neon-cyan
  glow: hover:shadow-neon-cyan
  shadow: shadow-neon-cyan
  hex: "#5eead4"
order: 2
category: introduction
related: ['github', 'copilot-fusion', 'copilot-chat', 'copilot-app', 'cloud-agent']
links:
  - group: 📖 公式ドキュメント
    label: GitHub Copilot 公式
    url: https://github.com/features/copilot
  - group: 📖 公式ドキュメント
    label: Copilot Trust Center
    url: https://resources.github.com/copilot-trust-center/
  - group: 📖 公式ドキュメント
    label: Copilot ドキュメント
    url: https://docs.github.com/copilot
  - group: 📖 公式ドキュメント
    label: GitHub Copilot app
    url: https://docs.github.com/en/copilot/concepts/copilot-surfaces/github-copilot-app
  - group: 📰 発表
    label: "GPT-5.5 is generally available for GitHub Copilot (2026-04-24)"
    url: https://github.blog/changelog/2026-04-24-gpt-5-5-is-generally-available-for-github-copilot
  - group: 📰 発表
    label: "Data residency (US + EU) and FedRAMP-authorized models in Copilot (2026-04-13)"
    url: https://github.blog/changelog/2026-04-13-copilot-data-residency-in-us-eu-and-fedramp-compliance-now-available
  - group: 📰 発表
    label: "Copilot SDK is now in public preview (2026-04-02)"
    url: https://github.blog/changelog/2026-04-02-copilot-sdk-in-public-preview
---

## 一言で

<div class="hero-quote hero-quote-mona">
  <p>GitHub Copilot は世界で最もご活用いただいている <strong>AI 開発ツール</strong>。</p>
  <p>IDE、ターミナル、GitHub.com の<strong>あらゆる場面</strong>で、開発者の<strong>フロー</strong>を加速します。</p>
</div>

## GitHub Copilot の歴史

<div class="copilot-history">
  <div class="ch-era" style="grid-column: 1 / 4">「副操縦士」(copilot) の時代</div>
  <div class="ch-era" style="grid-column: 4 / 5">Agent の台頭</div>
  <div class="ch-era" style="grid-column: 5 / 6">IDE 以外への展開</div>

  <div class="ch-arrow"></div>

  <div class="ch-card" data-tone="amber">
    <div class="ch-card-title">LLM による<br/>コード補完</div>
    <img class="ch-mona" src="/theomonfort/github-copilot-white-icon.svg" alt="" />
  </div>
  <div class="ch-card" data-tone="green">
    <div class="ch-card-title">Copilot Chat<br/>Ask Mode</div>
    <img class="ch-mona" src="/theomonfort/github-copilot-white-icon.svg" alt="" />
  </div>
  <div class="ch-card" data-tone="green">
    <div class="ch-card-title">Copilot Chat<br/>Edit Mode</div>
    <img class="ch-mona" src="/theomonfort/github-copilot-white-icon.svg" alt="" />
  </div>
  <div class="ch-card" data-tone="magenta">
    <div class="ch-card-title">GitHub Copilot<br/>Agent Mode</div>
    <img class="ch-mona" src="/theomonfort/github-copilot-white-icon.svg" alt="" />
  </div>
  <div class="ch-card" data-tone="cyan">
    <div class="ch-card-title">IDE 以外での<br/>GitHub Copilot</div>
    <img class="ch-mona" src="/theomonfort/github-copilot-white-icon.svg" alt="" />
  </div>

  <div class="ch-tag" data-tone="amber" style="grid-column: 1 / 2">コード補完だけ</div>
  <div class="ch-tag" data-tone="green" style="grid-column: 2 / 4">言われたことに応答する</div>
  <div class="ch-tag" data-tone="magenta" style="grid-column: 4 / 5">自律的に動く</div>
  <div class="ch-tag" data-tone="cyan" style="grid-column: 5 / 6">IDE 外でも利用可能</div>
</div>

## AI モデルと利用サーフェス <a class="h2-doc" href="https://docs.github.com/en/copilot/reference/ai-models/supported-models" target="_blank" rel="noopener noreferrer">📖 Docs</a>

**モデル：** GPT / Claude / Gemini / Grok / MAI / Kimi。対応クライアントではカスタムモデルと **BYOK** も利用可能。提供範囲はプラン、クライアント、ポリシーにより異なります。

| 利用する場所 | できること |
| --- | --- |
| **IDE** | VS Code、Visual Studio、JetBrains、Xcode、Eclipse、Neovim で開発 |
| <a class="retro-link" href="/theomonfort/playbook/copilot-app">Copilot App ↗</a> | 複数エージェントの並列実行、Issue 整理、PR 管理 |
| <a class="retro-link" href="/theomonfort/playbook/cli">ターミナル ↗</a> | Copilot CLI でシェルから作業 |
| <a class="retro-link" href="/theomonfort/playbook/cloud-agent">Cloud Agent ↗</a> / <a class="retro-link" href="/theomonfort/playbook/copilot-code-review">Code Review ↗</a> | 実装を委任 / PR をレビュー |
| <a class="retro-link" href="https://github.com/github/copilot-sdk" target="_blank" rel="noopener noreferrer">SDK ↗</a> | 自分のアプリに Copilot を組み込む |
| <a class="retro-link" href="/theomonfort/playbook/agentic-workflow">自動化 ↗</a> | リポジトリの作業をエージェント型ワークフローに |
| **Web / モバイル** | チャット、リモートセッション操作、クラウドでの作業開始 |

## 開発者へのインパクト

GitHub Copilot がもたらす開発者へのインパクト  
Accenture 社の開発者 450 名を対象にした 6 か月間の調査結果（2025）

| 活動 | 生産性 | 効率性 | 満足度 |
|---:|---:|---:|---:|
| <span class="big-stat">94%</span><br>作業の「フロー状態」を維持できたと回答 | <span class="big-stat">90%</span><br>より良いコードを書けていると実感 | <span class="big-stat">50%</span><br>ビルド数が増加 | <span class="big-stat">96%</span><br>初日から成功を実感 |
| <span class="big-stat">90%</span><br>情報探索に費やす時間が減少 | <span class="big-stat">88%</span><br>Copilot が提案したコードがそのまま採用された割合 | <span class="big-stat">84%</span><br>ビルド成功率が向上 | <span class="big-stat">90%</span><br>仕事への満足度が向上 |

## ひとつのサブスクで Codex・Claude も使える

GitHub Copilot のサブスクリプションがあれば、**Codex** と **Claude** の **エージェント（ハーネス）** を、**IDE** でも **Cloud Agent** としても使える。利用分は **Copilot AI クレジット** から直接支払われるので、追加契約は不要。

<div class="copilot-flow-small">

```mermaid
flowchart LR
  Sub["💎 GitHub Copilot<br/>ひとつのサブスクリプション"]

  subgraph IDE["💻 IDE エージェント"]
    direction TB
    VSC["Copilot"]
    JB["Codex"]
    CL["Claude"]
  end

  subgraph Cloud["☁️ Cloud エージェント(非同期コーディング)"]
    direction TB
    CA["Copilot Cloud Agent"]
    GH["Claude Coding Agent"]
    GO["Codex Coding Agent"]
  end

  Sub --> IDE
  Sub --> Cloud

  classDef sub fill:#11162c,stroke:#93a8ff,color:#93a8ff,stroke-width:2px
  classDef ide fill:#0b1420,stroke:#5eead4,color:#5eead4,stroke-width:2px
  classDef cloud fill:#0a1a14,stroke:#86efac,color:#86efac,stroke-width:2px
  class Sub sub
  class VSC,JB,CL ide
  class CA,GH,GO cloud
```

</div>

## なぜ企業は Copilot を選ぶのか

- <img src="/theomonfort/icons/play-cyan.svg" alt="" width="14" height="20" class="play-bullet" /> **オーケストレーション**<br/>　コーディングだけでなく、SDLC 全体にわたる AI
- <img src="/theomonfort/icons/play-cyan.svg" alt="" width="14" height="20" class="play-bullet" /> **モデル・エージェント・サーフェス全体での選択の自由**<br/>　あらゆるワークフローに最適なモデルとインターフェース。ベンダーロックインなし
- <img src="/theomonfort/icons/play-cyan.svg" alt="" width="14" height="20" class="play-bullet" /> **エンタープライズコントロール**<br/>　一元化されたガバナンス、可視性、セキュリティ
- <img src="/theomonfort/icons/play-cyan.svg" alt="" width="14" height="20" class="play-bullet" /> **コンプライアンス**<br/>　Copilot Proxy、ポリシー制御、公開コードフィルタ、対象利用に対する Microsoft の IP 保護
- <img src="/theomonfort/icons/play-cyan.svg" alt="" width="14" height="20" class="play-bullet" /> **最高のコストパフォーマンス**<br/>　プール型使用量、充実した組み込みエンタイトルメント、ACD による価格優位性の最大化

## セキュアでコンプライアントなアーキテクチャ

プロンプトや生成されたコードは **Copilot Proxy** を経由し、安心してエンタープライズで使える設計。<br/>
🔗 詳細は <a href="https://resources.github.com/ja/copilot-trust-center/" target="_blank" rel="noopener noreferrer" class="retro-link">Copilot Trust Center</a> を参照。

```mermaid
---
config:
  flowchart:
    htmlLabels: true
  themeCSS: |
    .nodeLabel { text-align: center !important; }
    .nodeLabel .llm-row { display: flex !important; flex-direction: row !important; justify-content: center !important; align-items: center !important; gap: 6px !important; margin-top: 4px !important; }
    .nodeLabel .llm-row img { width: 22px !important; height: 22px !important; object-fit: contain !important; }
    .nodeLabel .llm-row img.ms-ico { width: 17px !important; height: 17px !important; }
    .nodeLabel img.proxy-ico { width: 18px !important; height: 18px !important; display: inline-block !important; margin: 0 6px 0 0 !important; vertical-align: middle !important; }
---
flowchart LR
  Dev["👤 開発者"]
  Proxy["<img class='proxy-ico' src='/theomonfort/github-copilot-white-icon.svg' alt=''/><b>Copilot Proxy</b>"]
  LLM["<b>LLM プロバイダー</b><div class='llm-row'><img src='/theomonfort/llm-openai.png' alt=''/><img src='/theomonfort/llm-anthropic.svg' alt=''/><img src='/theomonfort/llm-gemini.png' alt=''/><img src='/theomonfort/llm-grok.png' alt=''/><img class='ms-ico' src='/theomonfort/llm-microsoft.svg' alt=''/></div>"]

  Dev -->|"文脈"| Proxy
  Proxy -->|"生成提案"| Dev
  Proxy <-->|" "| LLM

  classDef llm fill:#0a1a14,stroke:#86efac,color:#86efac,stroke-width:2px
  classDef proxy fill:#0b1420,stroke:#5eead4,color:#5eead4,stroke-width:2px
  classDef dev fill:#11162c,stroke:#93a8ff,color:#93a8ff,stroke-width:2px
  class LLM llm
  class Proxy proxy
  class Dev dev
```

Copilot Proxy で行われる処理：

- 🔒 文脈から **PII（個人識別情報）** を除去
- 🚫 文脈から **不適切な表現** をフィルタリング
- 🛡️ 文脈の **一般的なセキュリティ脆弱性** をチェック
- ⚖️ 生成提案を **IP（知的財産）フィルター** に通す
- 🔐 すべてのデータは **転送中に暗号化**
