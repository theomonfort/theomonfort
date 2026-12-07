---
title: Copilot Code Review
titleEn: Copilot Code Review
summary: Copilot をレビュアーとして手動・自動でアサインできる機能。コードの意図を読み、コメント・概要・修正提案を返す ── 人間レビューの前段ノイズ取りから自動化まで。
icon: /theomonfort/icons/copilot-code-review.png
color: amber
accent:
  text: text-crt-amber
  border: border-crt-amber
  glow: hover:shadow-neon-amber
  shadow: shadow-neon-amber
  hex: "#fcd34d"
order: 9
category: review
related: ['cloud-agent', 'instructions', 'agentic-workflow']
links:
  - label: 概要 — Code review (Docs)
    url: https://docs.github.com/en/copilot/concepts/code-review
  - label: 使い方 — Use Copilot code review
    url: https://docs.github.com/en/copilot/how-tos/use-copilot-agents/request-a-code-review/use-code-review
  - label: 自動レビュー設定
    url: https://docs.github.com/en/copilot/how-tos/agents/copilot-code-review/automatic-code-review
  - label: 対象外ファイル
    url: https://docs.github.com/en/copilot/reference/review-excluded-files
  - label: カスタム指示（custom instructions）
    url: https://docs.github.com/en/copilot/customizing-copilot/adding-repository-custom-instructions-for-github-copilot
  - label: 最適化 — Optimize code reviews
    url: https://docs.github.com/en/enterprise-cloud@latest/copilot/tutorials/optimize-code-reviews
  - label: Blog — 60M Copilot code reviews
    url: https://github.blog/ai-and-ml/github-copilot/60-million-copilot-code-reviews-and-counting/
  - label: Blog — More agents, fewer blind spots (Lite / Balanced / Max)
    url: https://github.blog/ai-and-ml/github-copilot/more-agents-fewer-blind-spots-inside-github-copilot-code-review/
  - group: 📰 Recent Changelog
    label: "AGENTS.md 対応・UI 改善 (2026-06-18)"
    url: https://github.blog/changelog/2026-06-18-copilot-code-review-agents-md-support-and-ui-improvements
  - group: 📰 Recent Changelog
    label: "新しい設定・制御オプション (2026-06-12)"
    url: https://github.blog/changelog/2026-06-12-copilot-code-review-new-configurations-and-controls
  - group: 📰 Recent Changelog
    label: "Apply review feedback via Cloud Agent (2026-05-19)"
    url: https://github.blog/changelog/2026-05-19-easily-apply-copilot-code-review-feedback-with-copilot-cloud-agent
  - group: 📰 Recent Changelog
    label: "Comment experience improvements (2026-05-12)"
    url: https://github.blog/changelog/2026-05-12-copilot-code-review-comment-experience-improvements
  - group: 📰 Recent Changelog
    label: "Code review will consume Actions minutes from 2026-06-01 (2026-04-27)"
    url: https://github.blog/changelog/2026-04-27-github-copilot-code-review-will-start-consuming-github-actions-minutes-on-june-1-2026
  - group: 📰 Recent Changelog
    label: "Code review now runs on an agentic architecture (2026-03-05)"
    url: https://github.blog/changelog/2026-03-05-copilot-code-review-now-runs-on-an-agentic-architecture
  - group: 📰 Recent Changelog
    label: "自動解決と分析の更新 (2026-09-11)"
    url: https://github.blog/changelog/2026-09-11-auto-resolution-and-analysis-updates-in-copilot-code-review/
  - group: 📰 Recent Changelog
    label: "Max パブリックプレビューと承認 GA (2026-10-28)"
    url: https://github.blog/changelog/2026-10-28-copilot-code-review-merge-with-confidence-with-max-and-approvals
  - group: 📰 Recent Changelog
    label: "依存関係の脆弱性・ライセンススキャン (2026-12-03)"
    url: https://blog.github.com/changelog/2026-12-03-copilot-code-review-dependency-scans/
  - group: 💰 課金の仕組み
    label: "Code review の推定消費量"
    url: https://docs.github.com/en/copilot/concepts/agents/code-review#estimated-consumption
---

## 一言で

<div class="hero-quote hero-quote-stars">
  <p>
    <strong>Copilot Code Review</strong> は、Copilot を <strong>レビュアーとして手動・自動でアサインできる</strong> 機能。
  </p>
  <p>
    アサインされた Copilot がコードの意図を読み、インラインコメント・PR 概要・修正提案を返してくれる。
  </p>
</div>

> 💡 **アナロジー**：**24/7 で待機している新人レビュアー**。基礎的な指摘・スタイル・null 安全性は全部任せて、人間は **設計・ビジネスロジック・メンタリング** に集中できる。

## Copilot Code Review の強み

- 🧠 **文脈を理解** — コードの意図を把握し、インラインコメント・**PR 概要**・修正提案を返す
- ⚙️ **自動化** — Repo / Org / Enterprise レベルで自動実行
- 📜 **カスタマイズ** — `copilot-instructions.md` / `AGENTS.md` でレビュー基準を定義
- 🔧 **修正** — 指摘を 1 件ずつ、またはまとめて一括修正
- 🖥️ **快適な UI** — VS Code / GitHub.com 上で提案された変更を **diff ビュー** でスムーズに確認・適用
- 🛡️ **コンテンツ除外を尊重** — Repo / Org / Enterprise の Copilot コンテンツ除外パスに従い、機微・無関係なファイルをレビュー対象から除外
- 🔎 **透明性** — Actions のログ・エージェントセッションですべて追跡可能

## 実績データ

日本を代表する **自動車業界・製造業** の顧客（2025 年 9 月〜 2026 年 2 月、PR Open Duration の中央値）。

<div class="bar-chart">
  <div class="bar-chart-title">PR の オープン期間 (日)</div>
  <div class="bar-chart-legend">
    <span><span class="dot dot-pink"></span> Copilot Code Review なし</span>
    <span><span class="dot dot-purple"></span> Copilot Code Review あり</span>
  </div>
  <div class="bar-groups">
    <div class="bar-group">
      <div class="bars">
        <div class="bar bar-pink" style="height: 88.75%"><span class="bar-value">14.2 日</span></div>
        <div class="bar bar-purple" style="height: 72.5%"><span class="bar-value">11.6 日</span></div>
      </div>
      <div class="bar-label">自動車業界の顧客</div>
    </div>
    <div class="bar-group">
      <div class="bars">
        <div class="bar bar-pink" style="height: 85%"><span class="bar-value">13.6 日</span></div>
        <div class="bar bar-purple" style="height: 69.4%"><span class="bar-value">11.1 日</span></div>
      </div>
      <div class="bar-label">製造業界の顧客</div>
    </div>
  </div>
</div>

> 💰 **ビジネス価値**：PR 承認 → マージまでの期間が短縮 ── **開発リードタイム** が縮み、市場投入スピードが上がる。極めて高い ROI。

## 使い方

| 場所 | トリガー | 何が起きる |
| --- | --- | --- |
| **GitHub.com 手動レビュー** | PR の **Reviewers** に `Copilot` を追加 | 数分後にインラインコメント + PR Overview が返ってくる（**Draft PR** でも Copilot 横の **Request** ボタンから即リクエスト可） |
| **GitHub.com 自動レビュー** | Repo / Org / Enterprise 設定で「PR 作成時に自動レビュー」を ON | すべての新規 PR が自動でレビューされる（3 ステップで Org 全体に展開可） |
| **VS Code** | `Copilot: Review uncomitted changes` を Source Control パネルから実行 | コミット前の変更にその場でレビュー → push 前にセルフチェック完了 |
| **GitHub CLI** | ターミナルで `/review` を実行 | 現在の作業ツリー / ブランチ差分をその場でレビュー — エディタを開かずに確認可能 |
| **GitHub CLI (rubber duck)** | 設計や実装方針を相談 → `rubber-duck` エージェントに壁打ち | 実装前に盲点・ロジック欠陥・代替案を指摘 → 手戻りを未然に防ぐ |

## 自動レビューのセットアップ

**Ruleset** で「PR 作成時に自動でレビュー」を有効化。Repo / Org / Enterprise の 3 レベルで適用範囲を選べる。

| スコープ | 設定パス | 主なオプション |
| --- | --- | --- |
| **リポジトリ** | Repo → **Settings** → *Code and automation* → **Rules** → **Rulesets** → *New branch ruleset* | ✅ Automatically request Copilot code review<br/>✅ Review new pushes<br/>✅ Review draft pull requests |
| **Organization** | Org → **Settings** → *Repository* → **Rulesets** → *New branch ruleset* | リポジトリをパターンで一括対象（`*-feature` など） |
| **Enterprise** | Enterprise → **Policies** → **Rulesets** | 全 Org に強制適用 — ガバナンスを一元管理 |

> 📘 公式手順：<a href="https://docs.github.com/en/copilot/how-tos/use-copilot-agents/request-a-code-review/configure-automatic-review" target="_blank" rel="noopener noreferrer" class="retro-link">Configure automatic code review</a> — スクリーンショット付き

## カスタマイズ

レビュー基準は **リポジトリ内のファイルに書くだけ**。Copilot Code Review が自動で読み込む。

| ソース | 場所 | 用途 |
| --- | --- | --- |
| **`copilot-instructions.md`** | `.github/copilot-instructions.md` | レビュー全体に効く基準（**4000 文字の上限は撤廃**、長文の詳細指示も全文反映） |
| **`NAME.instructions.md`** | `.github/instructions/` 配下 | `applyTo` で指定したパス・言語にだけ効く追加指示 |
| **`AGENTS.md`** | リポジトリ **ルート** | 既存の `AGENTS.md` があれば自動で文脈として利用 — Cloud Agent / CLI と同じ規約を共有 |

> 💡 **ポイント**：既に `AGENTS.md` で運用しているなら、追加設定なしでレビューにも同じ規約が効く。<a class="retro-link" href="/theomonfort/playbook/harness-engineering/?present=1&amp;slide=6">AGENTS.md とは？ ↗</a>
>
> 📘 公式手順：<a href="https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions" target="_blank" rel="noopener noreferrer" class="retro-link">Adding repository custom instructions for GitHub Copilot</a> — 3 種類のファイルと対応機能の一覧

## ガバナンスとランナー制御

Copilot Code Review は **エージェント型アーキテクチャ**で動作し、実体は **GitHub Actions ランナー**上で実行される（2026-06-01 以降 Actions 分を消費）。Org 管理者は実行環境を一元的に統制できる。

| 制御 | 設定パス | できること |
| --- | --- | --- |
| **ランナータイプ（Org）** | Org → **Copilot** → **Runner type** → *Runner type configuration* | 全リポジトリ既定のランナー（標準 / 大型 / セルフホスト）を一括設定。**ロック**すれば個別リポジトリ設定を上書き。Code Review と Cloud Agent の両方に適用 |
| **コンテンツ除外** | Repo / Org / Enterprise 設定（パスベースのルール） | 機微・無関係なファイル／ディレクトリをレビュー文脈から除外 |

> 🔧 **ランナー環境の作り込み**：サイズ拡張 / self-hosted / Windows への切替は `copilot-setup-steps.yml` で制御する。詳細は <a class="retro-link" href="/theomonfort/playbook/cloud-agent/">Cloud Agent ↗</a>（Code Review と同じ仕組み）。

## レビューの深さ、費用、エージェント <a class="h2-doc" href="https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/code-review#review-effort-level" target="_blank" rel="noopener noreferrer">📖 Docs</a>

<div class="det-widget">
<p class="det-hint">▸ レベルを選択 / 1 回の推定額 (USD、2026-11-11 時点)</p>
<div class="det-split">
<div class="det-list">
<details class="det-pick" name="review-effort">
<summary class="det-btn"><span class="det-name"><b>Lite</b> / $0.05 〜 $1</span></summary>
<div class="det-pane">
<p class="det-head"><span class="det-title">Lite</span></p>
<p class="det-why"><b>日常的な変更</b>を速く、低コストで確認。複数エージェントが別々の観点で分析し、結果を 1 つのレビューに統合する。</p>
</div>
</details>
<details class="det-pick" name="review-effort">
<summary class="det-btn"><span class="det-name"><b>Balanced</b> / $0.25 〜 $5</span></summary>
<div class="det-pane">
<p class="det-head"><span class="det-title">Balanced (default)</span></p>
<p class="det-why"><b>既定のレベル</b>。高推論モデルで複雑なロジック、セキュリティ、サービスをまたぐ変更を分析。Lite より深く調べ、AI クレジットも多く使う。</p>
</div>
</details>
<details class="det-pick" name="review-effort" open>
<summary class="det-btn"><span class="det-name"><b>Max</b> / $1.50 〜 $25</span></summary>
<div class="det-pane">
<p class="det-head"><span class="det-title">Max / Public preview</span></p>
<p class="det-why"><b>高リスクな PR 向け</b>。複数プロバイダーの高推論エージェントで独立に分析し、指摘を照合、検証。最も深く調べる分、時間とクレジットが増える。<br /><a href="https://github.blog/ai-and-ml/github-copilot/more-agents-fewer-blind-spots-inside-github-copilot-code-review/" target="_blank" rel="noopener noreferrer">Blog: More agents, fewer blind spots ↗</a></p>
</div>
</details>
<details class="det-pick" name="review-effort">
<summary class="det-btn"><span class="det-name">対象と管理設定</span></summary>
<div class="det-pane">
<p class="det-head"><span class="det-title">Access &amp; controls</span></p>
<p class="det-why"><b>対象：</b>Pro / Pro+ / Max / Business / Enterprise。Code review を有効化。<br /><b>選択：</b>PR の <b>Reviewers</b> または既定値。<br /><b>管理者：</b>enterprise / org / repo で既定値と上限を設定。Max は上限で許可する必要がある。</p>
</div>
</details>
<details class="det-pick" name="review-effort">
<summary class="det-btn"><span class="det-name">費用とエージェントの文脈</span></summary>
<div class="det-pane">
<p class="det-head"><span class="det-title">Estimates, not caps</span></p>
<p class="det-why">AI クレジットは PR サイズや指示で変動し、推定額を超える場合もある。<b>Actions 分は別。</b><br />Actions が使えなくてもレビューは続くが、プロジェクト全体の文脈収集などのエージェント機能は使えない。</p>
</div>
</details>
<details class="det-pick" name="review-effort">
<summary class="det-btn"><span class="det-name">承認 / GA</span></summary>
<div class="det-pane">
<p class="det-head"><span class="det-title">Approvals / GA</span></p>
<p class="det-why"><b>Max とは別設定で、既定は OFF。</b>有効にすると Copilot の承認が必須承認数にカウントされる。新しいコミットで承認は解除され、再レビューで再判定できる。</p>
</div>
</details>
</div>
<div class="det-screen"><p class="det-empty">レベルを選択 ▸</p></div>
</div>
</div>

## 限界と人間の役割

Copilot Code Review は **強力だが万能ではない**。次の領域は人間が引き続き担う：

- **ビジネスロジックの正しさ** ── 要件・仕様と照合する判断は AI には不可
- **深いセキュリティ分析** ── SAST / SCA は **CodeQL** など専用ツールと併用
- **設計レビュー** ── アーキテクチャ・モジュール境界・トレードオフの議論
- **メンタリング** ── なぜそう書くべきかをチームメンバーに伝える

> 🎯 **役割分担**：AI が **基礎指摘・スタイル・null 安全性・テスト不足** を全部拾ってくれる分、人間は **設計・要件・育成** という付加価値の高い仕事に時間を使える。

## Code Review の依存関係スキャン <a class="h2-doc" href="https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/configure-code-review#configuring-dependency-scans" target="_blank" rel="noopener noreferrer">📖 Docs</a> <input type="checkbox" id="demo-ccr-dependency-scans" class="demo-toggle" /><label class="h2-demo" for="demo-ccr-dependency-scans">&#9658; DEMO</label>

<div class="demo-panel">
<label class="demo-scrim" for="demo-ccr-dependency-scans" aria-label="デモ手順を閉じる"></label>
<div class="demo-window" role="group" aria-label="デモ手順">
<div class="demo-head"><span class="demo-tag">DEMO</span><span class="demo-name">Dependency scans</span><span class="demo-note">発表者専用</span><label class="demo-close" for="demo-ccr-dependency-scans" aria-label="閉じる">&#10005;</label></div>
<ol class="demo-steps">
<li>
<p class="demo-step-title">設定を開く</p>
<p>Organization または repository の <b>Settings → Copilot → Code review → Security</b>。Repository の設定が Organization の既定値を上書きする。</p>
</li>
<li>
<p class="demo-step-title">両方のスキャンを ON</p>
<p><b>Dependency vulnerabilities:</b> <code class="demo-path">ON</code> &nbsp; <b>License compliance:</b> <code class="demo-path">ON</code> にして保存。</p>
</li>
<li>
<p class="demo-step-title">依存を変更する PR を作る</p>
<p>既存のデモ用リポジトリで manifest のパッケージを追加・更新し、Copilot にレビューを依頼。</p>
<p class="demo-out">脆弱な依存や許可リスト外のライセンスに Copilot がインラインでコメントする。</p>
</li>
</ol>
</div>
</div>

PR で追加された依存関係をチェックする方法は 2 つ：**Copilot Code Review** と **GHAS Dependency Review**。どちらも脆弱性とライセンスを検出する。違いは **Copilot は指摘、Dependency Review は強制**。

| | Copilot スキャン | GHAS <a class="retro-link" href="https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/manage-your-dependency-security/configure-dependency-review-action" target="_blank" rel="noopener noreferrer">Dependency Review ↗</a> |
| --- | --- | --- |
| 💬 結果 | レビューコメント | Pass/fail チェック |
| 🛡️ 脆弱性 | Low は対象外 | Severity しきい値を設定 |
| 📜 ライセンス | 組み込み許可リスト | 自社の allow/deny ルール |
| 🚫 マージ | **ブロックしない** | **ブロック可能**（必須チェック） |
| 🏷️ 提供状況 | Preview、AI クレジット | GA、Code Security ライセンス |
