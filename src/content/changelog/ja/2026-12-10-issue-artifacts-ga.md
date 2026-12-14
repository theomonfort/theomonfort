---
title: "Issue artifacts が一般提供に"
date: "2026-12-10"
summary: "計画、調査、リンク、HTML モックアップを Issue に直接添付し、エージェントとチームが同じコンテキストを共有できます。"
category: issues
status: "一般提供"
source: "https://blog.github.com/changelog/2026-12-10-issue-artifacts-ga/"
demoLinks:
  - label: "theomonfort/virtual-universe-26#1（artifact 3 件）"
    url: "https://github.com/theomonfort/virtual-universe-26/issues/1"
  - label: "Docs → Using artifacts with issues"
    url: "https://docs.github.com/issues/tracking-your-work-with-issues/using-issues/using-artifacts-with-issues"
demo:
  - "サンプルの Issue を開き、artifact を全画面表示も含めて見せる。"
  - "Copilot app で Issue に取り組み、計画や HTML モックアップを依頼する。artifact が Issue に自動で添付されることを見せる。"
  - "ターミナルで gh issue artifact list 1 -R theomonfort/virtual-universe-26 を実行する。"
---

### 覚えておきたいこと

- **何ができるか**：計画、調査、リンク、可視化など、エージェントの出力や重要なコンテキストを Issue に添付できます。コーディングエージェントはより多くのコンテキストを使え、チームには作業の記録が残ります。
- **GA での追加点**：全画面表示、Copilot app での HTML artifact の作成と編集、Slack のスレッドから Issue を作成してスレッドを artifact として添付する機能（Teams は近日対応）。
- **作成方法は 3 つ**：GitHub.com の **Add artifact** ボタン、Issue に取り組む Copilot app のセッション、他のエージェントやツールからの `gh issue artifact` コマンド。
- **利用条件**：GitHub.com の GitHub Free、Team、Enterprise Cloud。GHES は 3.25 で対応予定、データ所在地付き GHEC は 2027 年初めに対応予定です。
