---
title: "Copilot in the cloud：ターミナル、ポート転送、computer use、dotfiles"
date: "2026-12-17"
summary: "クラウドサンドボックスのファイル、ターミナル、ポート転送、Tailscale 接続が一般提供に。クラウドセッションで computer use が使えるようになり、dotfiles リポジトリから個人のスキル、カスタムエージェント、カスタム指示を同期できます。"
category: copilot
status: "一般提供 / 提供開始"
source: "https://github.blog/changelog/2026-12-15-new-ways-to-build-and-test-with-copilot-in-the-cloud/"
---

### 主な更新

- **ファイルブラウザー（一般提供）**：Copilot のクラウドサンドボックス内のファイルを閲覧し、入力ファイルのアップロードや成果物のダウンロードができます。Copilot App、VS Code、github.com で利用できます。
- **ターミナル（一般提供）**：Copilot と同じ環境でコマンドを実行し、テストや調査ができます。github.com は Open workbench → New workbench tab → Terminal、GitHub Mobile は ... → Terminal、Copilot App は Toggle panel → Terminal から開きます。
- **ポート転送（一般提供）**：サンドボックスで動く Web アプリや API に自分の端末からアクセスできます。URL はプライベートで、GitHub にサインインした本人だけが開けます。12 月中に段階的に全プランへ展開（データレジデンシー付き GHE.com を含む）。
- **Tailscale 接続（一般提供）**：リポジトリまたは Organization の Agents シークレットに `COPILOT_TAILSCALE_AUTH_KEY` を追加すると、プライベートなパッケージレジストリやステージング環境にアクセスできます。アクセス範囲は Tailscale grants で制御します。
- **クラウドセッションでの computer use**：サンドボックス内のデスクトップアプリやプリインストールのブラウザーを操作し、スクリーンショットや動画で結果を共有します。Copilot App、VS Code、github.com、GitHub Mobile で利用できます。
- **dotfiles でカスタマイズを同期**：dotfiles リポジトリの `.copilot` ディレクトリ（ローカルの `~/.copilot` と同じ構成）から、個人のスキル、カスタムエージェント、カスタム指示をすべてのクラウドセッションに持ち込めます。[Copilot in the cloud の設定](https://github.com/settings/copilot/coding_agent)でリポジトリを選び、Sync your customizations to the cloud を有効にします。github.com と GHEC で提供中、GHES は 3.25 で対応予定。

[computer use の発表](https://github.blog/changelog/2026-12-15-github-copilot-computer-use-available-on-linux-and-in-the-cloud-select-an-option/) / [dotfiles の発表](https://github.blog/changelog/2026-12-17-sync-your-copilot-customizations-to-the-cloud-with-dotfiles/) / [クラウドセッションの個人設定](https://docs.github.com/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/personalize-cloud-sessions#enabling-dotfiles-for-your-cloud-sessions)
