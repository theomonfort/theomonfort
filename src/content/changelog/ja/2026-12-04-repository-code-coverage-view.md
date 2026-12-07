---
title: "リポジトリの Code coverage ビュー"
date: "2026-12-04"
summary: "デフォルトブランチのカバレッジ、推移、目標をリポジトリ単位で確認できます。"
category: security
status: "パブリックプレビュー"
source: "https://github.blog/changelog/2026-12-04-repository-code-coverage-view-is-now-in-public-preview/"
demoLinks:
  - label: "octodemo/tj-node-epl → Code coverage"
    url: "https://github.com/octodemo/tj-node-epl/security/quality/code-coverage"
  - label: "Docs → Viewing code coverage for your repository"
    url: "https://docs.github.com/en/enterprise-cloud@latest/code-security/how-tos/maintain-quality-code/view-repository-coverage"
demo:
  - "Security and quality タブ → Code quality → Standard findings を開き、Code coverage カードの View insights をクリック。現在のカバレッジ、推移グラフ（14/30/90 日）、歯車アイコンからの目標設定を見せる。"
---

### 覚えておきたいこと

- **新しい点**：これまでは PR ごとのカバレッジ差分のみでしたが、デフォルトブランチ全体の値と推移をリポジトリ単位で見られます。
- **計算方法**：テストで実行された行 ÷ 実行可能な行。複数のレポートは結合し、重複する行は 1 回だけ数えます。
- **前提**：Code Quality を有効化し、デフォルトブランチから Cobertura XML をアップロードすること。
- **推移**：最新のデフォルトブランチのレポートから 1 日 1 回更新されます。意味のあるグラフにするには main から定期的にアップロードします。
- **目標**：表示のみでマージはブロックしません。ブロックはルールセットのしきい値で行います。
- **対象**：GHEC（データレジデンシー含む）と Team。GHES は対象外です。
