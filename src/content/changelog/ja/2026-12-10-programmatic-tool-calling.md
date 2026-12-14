---
title: "GitHub Copilot のプログラムによるツール呼び出し"
date: "2026-12-10"
summary: "ツールを呼ぶたびにモデルへ戻る代わりに、Copilot が短いプログラムで呼び出しをまとめて実行し、最終結果だけを返します。"
category: copilot
status: "パブリックプレビュー"
source: "https://blog.github.com/changelog/2026-12-10-programmatic-tool-calling-in-github-copilot/"
demo:
  - "Copilot CLI で /settings programmaticToolCalling on を実行し、CLI を再起動する。"
  - "多数の項目を扱う複数ステップの作業を依頼する。例：このリポジトリのオープンな Issue を一覧にして、それぞれのラベルを確認し、ラベルのないものだけを教えてください。"
  - "セッション内の run_program の呼び出しを見せる。1 つのプログラムが呼び出しをまとめ、最終的な一覧だけがモデルに返る。"
---

### 覚えておきたいこと

- **変わること**：セッションのモデルが短い JavaScript プログラムを書き、Copilot が `run_program` ツールで実行します。依存する呼び出しの連結、項目のループ、大きな出力の絞り込みをプログラム内で行い、最終結果だけをモデルに返します。
- **メリット**：モデルとの往復が減るため、複数ステップの作業が速くなり、コンテキストのノイズと定型作業のトークン消費も減ります。
- **安全性**：プログラムは Copilot ランタイム内の制限された JavaScript 環境でローカル実行され、Copilot の既存ツール以外からはファイルシステム、ネットワーク、シェルに直接アクセスできません。各ツール呼び出しは通常の権限確認、hooks、サンドボックス設定を通ります。
- **利用条件**：すべての Copilot プランでパブリックプレビュー、既定ではオフです。Copilot Business / Enterprise では組織の既存の Copilot ポリシーに従います。

### 有効にする方法

| クライアント | 設定 |
| --- | --- |
| Copilot CLI（v1.0.123 以降） | `/settings programmaticToolCalling on` を実行して再起動 |
| Copilot app（v1.7.0 以降） | **Settings → Experimental → Programmatic tool calling**（新しいセッションに適用） |
| VS Code（v1.150.0 以降） | `chat.copilot.programmaticToolCalling.enabled` |
| Copilot SDK（v2.0.11 以降） | セッションオプションで `tools.programmaticToolCalling.enabled: true` |

[Copilot SDK ドキュメント](https://github.com/microsoft/copilot-sdk)
