---
title: Copilot Access への移行
titleEn: Copilot Access
summary: GitHub Enterprise に Copilot へのアクセスが含まれる新しい課金モデル。GHE ライセンス保有者は Copilot の席料金 $0、AI 利用は初回から従量課金。何が変わるか、移行前の準備、移行日の設定手順を整理。
icon: 🎟️
color: magenta
order: 30.6
category: administration
related: ['usage-based-billing', 'license-management', 'cost-centers-and-budgets', 'governance']
links:
  - group: 📰 Recent Changelog
    label: "GitHub Enterprise now includes access to GitHub Copilot (2026-10-28)"
    url: https://github.blog/changelog/2026-10-28-github-enterprise-now-includes-access-to-github-copilot/
  - group: 📖 公式ドキュメント
    label: GitHub Enterprise と Copilot の課金の変更点
    url: https://docs.github.com/ja/enterprise-cloud@latest/copilot/get-started/whats-changing-with-github-enterprise-and-copilot
  - group: 📖 公式ドキュメント
    label: Copilot billing for enterprises
    url: https://docs.github.com/en/copilot/concepts/billing-and-usage/organizations-and-enterprises/billing
  - group: 📖 公式ドキュメント
    label: Budgets for usage-based billing
    url: https://docs.github.com/en/enterprise-cloud@latest/copilot/concepts/billing-and-usage/organizations-and-enterprises/budgets
  - group: 📖 公式ドキュメント
    label: Managing Copilot network access
    url: https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/administer-copilot/manage-for-enterprise/manage-access/manage-network-access
  - group: 💰 課金の仕組み
    label: Models and pricing for GitHub Copilot
    url: https://docs.github.com/en/enterprise-cloud@latest/copilot/reference/copilot-billing/models-and-pricing
  - group: 💰 課金の仕組み
    label: Plans for GitHub Copilot
    url: https://docs.github.com/en/enterprise-cloud@latest/copilot/get-started/plans
  - group: 💬 コミュニティ
    label: GitHub Community discussion
    url: https://github.com/orgs/community/discussions/211016
---

## 一言で

<div class="hero-quote">
  <p>
    <strong>Copilot Access</strong> は、GitHub Enterprise に Copilot へのアクセスを含める新しい課金モデル。GHE ライセンスを持つユーザーは <strong>Copilot の席料金が $0</strong>。
  </p>
  <p>
    代わりに付属の AI クレジットはなく、<strong>AI 利用は初回から従量課金</strong>。管理の中心は「席の数」から「予算」に移る。
  </p>
</div>

## 何が変わる？ <a class="h2-doc" href="https://docs.github.com/ja/enterprise-cloud@latest/copilot/get-started/whats-changing-with-github-enterprise-and-copilot" target="_blank" rel="noopener noreferrer">📖 Docs</a>

席料金に AI クレジットが付く従来プランから、**席料金なし + 全量従量課金** のモデルへ（**2026-12-18 時点**、定価）。

<div class="tbl-compact">

| モデル | 1 ユーザーの席料金 / 月 | 付属 AI クレジット |
| --- | --- | --- |
| Copilot Business | $19 | 1,900 / 人、プール共有 |
| Copilot Enterprise | $39 | 3,900 / 人、プール共有 |
| **Copilot Access**（GHE ライセンスあり） | **$0** | **なし**（初回から従量） |
| **Copilot Standalone**（GHE ライセンスなし） | **$10** | **なし**（初回から従量） |

</div>

- 🧠 機能とモデルは **Copilot Enterprise と同等**（管理者のポリシーと予算の範囲内）。
- 🔀 GHE 経由と Standalone は**同じ Enterprise で併用可**。Business / Enterprise の席とは **org 単位でも併用不可**。

## 移行で変わること、変わらないこと <a class="h2-doc" href="https://docs.github.com/ja/enterprise-cloud@latest/copilot/get-started/whats-changing-with-github-enterprise-and-copilot" target="_blank" rel="noopener noreferrer">📖 Docs</a>

課金モデルは **Enterprise 全体で 1 つ**。移行日にすべての org がまとめて切り替わる。

<div class="admin-columns">
<div>

### ✅ 変わらない

- 👥 **現在の Copilot ユーザーはそのまま。** GHE を持つ全メンバーに自動で付与されることはない。追加は従来どおりメンバー、team、org に割り当てる。
- 🔧 ポリシー、アクセス設定、予算、アラート、利用レポートは**維持**。
- 🎫 GHE ライセンスは**変更なし**。

</div>
<div>

### 🔄 変わる

- 💳 Business / Enterprise の席料金と**付属 AI クレジットがなくなる**。
- 📈 Chat、エージェントなどの AI 利用は**初回から課金**。
- 🌐 接続先は **Copilot Enterprise のエンドポイント**になる。
- ⚠️ 確定後は**元に戻せない**（移行日の前なら変更、取り消しは可能）。

</div>
</div>

## 予算を使い切ったら？ <a class="h2-doc" href="https://github.blog/changelog/2026-10-28-github-enterprise-now-includes-access-to-github-copilot/" target="_blank" rel="noopener noreferrer">📖 Docs</a>

付属クレジットがないため、**予算**が利用できる範囲を決める。ただし予算切れで**席が外れることはない**。

<div class="tbl-compact">

| 機能 | 予算が残っていない時 |
| --- | --- |
| ⌨️ コード補完、Next Edit Suggestions | ✅ **引き続き使える** |
| 💬 Copilot Chat | ❌ 予算が必要 |
| 🔍 Copilot code review | ❌ 予算が必要 |
| ☁️ Copilot in the cloud（cloud agent など） | ❌ 予算が必要 |
| 🎟️ Copilot の席 | ✅ **維持**。予算を戻せば再開 |

</div>

## コストを試算する <a class="h2-doc" href="https://docs.github.com/ja/enterprise-cloud@latest/copilot/get-started/whats-changing-with-github-enterprise-and-copilot#estimate-your-monthly-costs" target="_blank" rel="noopener noreferrer">📖 Docs</a>

**同じ月、同じユーザー、同じ利用量**で比較する。

1. 🧾 **現在の月額**：Copilot ライセンス料金 + 従量課金の料金を請求記録から合計。
2. 📊 **利用量を全量で再計算**：AI usage ダッシュボードかエクスポートから、**付属プールで賄われていた分も含めた**全利用を<a class="retro-link" href="https://docs.github.com/en/enterprise-cloud@latest/copilot/reference/copilot-billing/models-and-pricing" target="_blank" rel="noopener noreferrer">モデル単価 ↗</a>で計算。超過分だけではない。
3. 👤 **Standalone の人数 × $10**：GHE ライセンスを持たない Copilot ユーザー。
4. ➕ **利用料金 + Standalone 料金を合計**し、現在の月額と比較する。

> ⚠️ 席料金が下がっても、**総額が下がるとは限らない**。付属クレジットがない分、AI 利用によって月額は増えることも減ることもある。個別の価格と移行条件はアカウントチームに確認。

## 移行前の準備 <a class="h2-doc" href="https://docs.github.com/ja/enterprise-cloud@latest/copilot/get-started/whats-changing-with-github-enterprise-and-copilot#prepare-for-a-voluntary-transition" target="_blank" rel="noopener noreferrer">📖 Docs</a>

移行日より前に、課金や接続に影響する 3 つの設定を確認する。

<div class="tbl-compact">

| 確認すること | 内容 |
| --- | --- |
| 💰 **予算を引き上げる** | 付属 AI クレジットのプールがなくなるため、超過分だけを想定した予算では**足りない**。試算をもとに **AI 利用の全量**をカバーする額へ引き上げる。不足すると Chat、code review、cloud が止まる |
| 🤖 **AI credits paid usage** | Enterprise の **AI Controls** にあるポリシー。既定で有効。**無効だとクレジットを使う機能が使えない** |
| 🌐 **ネットワーク許可リスト** | `*.business.githubcopilot.com` だけを許可している場合、移行前に `*.enterprise.githubcopilot.com` を追加 |

</div>

## 移行日の設定 <a class="h2-doc" href="https://docs.github.com/ja/enterprise-cloud@latest/copilot/get-started/whats-changing-with-github-enterprise-and-copilot#schedule-a-voluntary-transition" target="_blank" rel="noopener noreferrer">📖 Docs</a> <input type="checkbox" id="demo-copilot-access-schedule" class="demo-toggle" /><label class="h2-demo" for="demo-copilot-access-schedule">&#9658; DEMO</label>

<div class="demo-panel">
<label class="demo-scrim" for="demo-copilot-access-schedule" aria-label="デモ手順を閉じる"></label>
<div class="demo-window" role="group" aria-label="デモ手順">
<div class="demo-head"><span class="demo-tag">DEMO</span><span class="demo-name">Explore your transition</span><span class="demo-note">発表者専用</span><label class="demo-close" for="demo-copilot-access-schedule" aria-label="閉じる">&#10005;</label></div>
<ol class="demo-steps">
<li>
<p class="demo-step-title">LICENSING を開く</p>
<p>Enterprise → <b>Billing and licensing</b> → <b>Licensing</b>。</p>
<p class="demo-out">右上に <b>GitHub Enterprise now includes access to GitHub Copilot</b> のバナーが表示される。</p>
</li>
<li>
<p class="demo-step-title">ウィザードを開始</p>
<p>バナー末尾の <b>Explore your transition</b> をクリック。</p>
<p class="demo-out">右側に <b>Transition plan</b> の 4 ステップが表示される。</p>
</li>
<li>
<p class="demo-step-title">影響を確認</p>
<p><b>What is Copilot access?</b>：現在のプランと移行後の席料金の比較。<b>Understand the impact</b> と <b>Prepare for the change</b> を <b>Next</b> で進める。</p>
</li>
<li>
<p class="demo-step-title">移行日を選ぶ</p>
<p><b>Transition date *</b>：<code class="demo-path">Jan 1, 2027</code> など。<b>Member access</b> と <b>Your billing after transition</b> を確認。</p>
<p class="demo-out">チェックボックスと <b>Schedule transition</b> は見せるだけ。<b>デモ Enterprise でもクリックしない</b>（確定は取り消せない契約上の同意）。</p>
</li>
</ol>
</div>
</div>

**Enterprise owner** が Enterprise の **Billing and licensing → Licensing** から操作する。

1. 🏁 バナー「GitHub Enterprise now includes access to GitHub Copilot」の **Explore your transition**
2. 📘 **What is Copilot access?** → **Understand the impact** → **Prepare for the change** を確認
3. 📅 **Schedule transition** で **Transition date** を選ぶ。必ず**請求サイクルの初日**（翌月以降）
4. ☑️ 同意のチェックボックスを確認し、**Schedule transition**

移行日までは現在のプランがそのまま。当日に Enterprise 全体で Copilot Access に切り替わる。

> 📅 選べる移行日の例：**2027/1/1、2/1、3/1、4/1**（**2026-12-01 時点**）。

## 対象とよくある質問 <a class="h2-doc" href="https://docs.github.com/ja/enterprise-cloud@latest/copilot/get-started/whats-changing-with-github-enterprise-and-copilot#who-is-eligible" target="_blank" rel="noopener noreferrer">📖 Docs</a>

移行は**任意**。Business / Enterprise の Enterprise が自動で切り替わることはない（**2026-12-18 時点**）。

<div class="tbl-compact">

| 質問 | 回答 |
| --- | --- |
| 🤝 誰が使える？ | GitHub / Microsoft のアカウントチームと契約している GHEC（2026-10-28 から）。セルフサービス契約は段階的に開放 |
| 🚫 対象外は？ | GitHub Free / Team の org、GHEC のセルフサービストライアル |
| 🔘 ボタンが出ない | その Enterprise ではセルフスケジュールが未提供。アカウントチームに対象確認と移行調整を依頼 |
| 🗓️ 日付を変えたい | 移行日の前なら**変更、取り消し**できる |
| 🧾 Business / Enterprise は？ | 新規、既存とも**引き続き購入可能**。移行しなくてもよい |

</div>
