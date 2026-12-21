---
title: "Copilot app で MCP Apps が使えるように"
date: "2026-12-16"
summary: "MCP サーバーのツールが、テキストや JSON だけでなく、グラフ、ダッシュボード、フォームなどの操作できる UI を会話の中に返せるようになりました。"
category: copilot
status: "パブリックプレビュー"
source: "https://github.blog/changelog/2026-12-16-mcp-apps-in-ghcp-app-public-preview/"
demoLinks:
  - label: "Docs → Copilot app で MCP Apps を使う"
    url: "https://docs.github.com/en/copilot/how-tos/github-copilot-app/customize-github-copilot-app#using-mcp-apps"
  - label: "Excalidraw MCP server（リモート、アカウント不要）"
    url: "https://github.com/excalidraw/excalidraw-mcp#remote-recommended"
demo:
  - "Copilot app の Customize → MCP で、カスタムサーバー https://mcp.excalidraw.com/mcp を追加し、新しいセッションを開く。"
  - "依頼する：Excalidraw で GitHub のフローのアーキテクチャを描いて：開発者 → PR → GitHub Actions（テスト + Code Scanning）→ Copilot レビュー → マージ → デプロイ。図が会話の中にライブで描かれる。"
  - "Open in side panel で図を横に固定し、手で編集する。続けて「PR の前に push protection 付きの Secret Scanning を追加して」と依頼すると、同じ図が更新される。"
---

### 覚えておきたいこと

- **これまで**：MCP ツールの結果はテキストか JSON だけでした。Copilot がそれを要約して文章で説明し、グラフやダッシュボードを確認するには別のタブでツールを開く必要がありました。
- **これから**：ツールが **MCP App** を返すと、操作できる UI が会話の中に表示されます。グラフを探索したり、ダッシュボードを確認したり、フォームに入力したりできます。**Open in side panel** でサイドパネルに固定すれば、チャットを続けながら表示しておけます。
- **なぜ重要か**：テキストでは伝わりにくい結果（時系列のレイテンシ、アーキテクチャ図など）を、そのまま見て操作できます。ツールを切り替える必要がなく、フォームやドロップダウンによる構造化された入力で、自由入力より間違いが減ります。
- **例**：GitHub MCP server は PR 作成時に、タイトル、ブランチ、レビュアーを編集できる PR ビューを返します。Excalidraw ではアーキテクチャ図、Datadog ではレイテンシのグラフを会話の中で操作できます。
- **オープンな標準**：MCP Apps は Copilot 独自の形式ではなく、MCP プロトコルの拡張です。サーバー側で一度作れば、対応するクライアントで使えます。
- **設定**：追加設定は不要です。接続したサーバーが MCP App を返し、**MCP Apps** 設定（Settings → Experimental → Sessions）がオンのときに表示されます。MCP App のないツールは従来どおり動作します。

[Playbook：MCP Server（スライド 8）](https://theomonfort.github.io/theomonfort/playbook/mcp/?present=1&slide=8)
