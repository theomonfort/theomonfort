---
title: "Decision models：エージェントを動かす前に、はい／いいえや分類を即判定"
date: "2026-12-12"
summary: "質問に対して、決められた選択肢から答えと確率だけを返す専用モデルです。チャットのターンを使わずに、振り分けや分類ができます。"
category: copilot
status: "パブリックプレビュー"
source: "https://blog.github.com/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/"
demoLinks:
  - label: "Copilot SDK（decisions.ask）"
    url: "https://github.com/microsoft/copilot-sdk"
demo:
  - "issue 本文を `copilot -p \"Classify this issue\" --decision choice --choice bug --choice feature --choice question` にパイプで渡し、答えと各選択肢の確率が返ることを見せる。"
---

### 何ができる？

判定専用のモデル **`gpt-6-luna-decisions`**（手元のアカウントでの既定）と **`microsoft-decision-1-1`** が、文脈に対する**選択肢の決まった質問**（はい／いいえ、選択、スコア）に答えます。返すのは**答えと確率だけ**で、1 回の高速な推論で完了します。

### ユースケース

- **issue のトリアージ**：新しい issue を bug／feature／question に自動分類し、担当キューに振り分ける。
- **重いエージェントの前のゲート**：「この PR は認証や権限に触れている？」が yes のときだけ、セキュリティレビューのエージェントを動かす。
- **ワークフローの前段フィルタ**：新しい changelog がどのドキュメントに影響するかを一度に判定し、該当するものだけをエージェントに更新させる（1 リクエスト最大 32 問）。

### 利用条件

- すべての Copilot プランで**パブリックプレビュー**。Copilot CLI（`copilot -p --decision`）と Copilot SDK から使う、スクリプトやワークフロー向けの機能で、**モデルピッカーには表示されません**。
- CLI では機能フラグ `COPILOT_CLI_ENABLED_FEATURE_FLAGS=DECISIONS_API` が必要です。
- 2026-12-14 時点で専用の料金は公開されていません。

[Microsoft Decision 1 モデル（Foundry）](https://commandline.microsoft.com/microsoft-decision-1-model-foundry/)
