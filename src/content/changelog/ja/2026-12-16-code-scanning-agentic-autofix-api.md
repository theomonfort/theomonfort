---
title: "REST API で Code scanning アラートを agentic autofix に送信"
date: "2026-12-16"
summary: "1 回の API 呼び出しで、同じリポジトリの Code scanning アラートを最大 25 件まとめて agentic autofix セッションに割り当てられます。"
category: security
source: "https://blog.github.com/changelog/2026-12-16-assign-code-scanning-alerts-to-agentic-autofix-with-github-rest-api/"
---

- **使い方**：`POST /repos/{owner}/{repo}/code-scanning/agentic-autofixes` に `alert_numbers` 配列を送ります。`202 Accepted` はセッションがキューに入ったことを示します。
- **要件**：書き込み権限、Code scanning アラートの管理権限、agentic autofix の有効化が必要です。Code Security または GHAS を持つ GHEC（データレジデンシー含む）が対象で、GHES は対象外です。
- **Code Quality**：まだ非対応です。検出結果を Copilot に割り当てられるのは UI のみで、Code Quality の検出結果用 REST API と MCP ツールは読み取り専用です（2026-12-21 時点）。

[Docs：Send code scanning alerts to agentic autofix](https://docs.github.com/ja/enterprise-cloud@latest/rest/code-scanning/code-scanning#send-code-scanning-alerts-to-agentic-autofix)
