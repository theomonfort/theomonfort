---
title: "GitHub MCP で Code Quality の検出結果を一覧表示"
date: "2026-12-17"
summary: "エージェントは検出結果の番号がわからなくても、未解決または却下済みの Code Quality の検出結果を一覧表示できます。"
category: security
source: "https://blog.github.com/changelog/2026-12-17-list-github-code-quality-findings-with-the-github-mcp-server/"
---

`code_quality` ツールセットを有効にすると、`list_code_quality_findings` で一覧を、`get_code_quality_finding` で詳細を確認できます。リポジトリでの Code Quality の有効化と、検出結果の閲覧権限が必要です。

### GitHub MCP がすでに対応しているセキュリティ機能

- **Code scanning**（`code_security`）：アラートの一覧表示、詳細確認、却下、再オープン。
- **Secret scanning**（`secret_protection`）：アラートの一覧表示、詳細確認、解決、再オープン。リモートサーバーでは[オンデマンドスキャン](https://docs.github.com/ja/code-security/how-tos/use-ghas-with-ai-coding-agents/scan-for-secrets-with-github-mcp-server)にも対応。
- **Dependabot**（`dependabot`）：アラートの一覧表示、詳細確認、却下、再オープン。

[GitHub MCP のツール一覧](https://github.com/github/github-mcp-server#tools)
