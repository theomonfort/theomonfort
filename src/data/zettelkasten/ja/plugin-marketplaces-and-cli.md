---
title: "プラグインマーケットプレースと CLI"
---

**プラグインマーケットプレースと CLI**は、[[Agent Plugins|エージェントプラグイン]]のインストール、ローカルテスト、エンタープライズのマーケットプレースポリシーを管理します。

## 組み込みマーケットプレースと CLI コマンド

**`copilot-plugins`**（GitHub 公式）と **`awesome-copilot`**（コミュニティ提供、[[Skill Registries & CLI|スキルレジストリと CLI]]と共通）の2つのマーケットプレースが標準で付属します。

| コマンド | 操作 |
| --- | --- |
| `copilot plugin marketplace browse awesome-copilot` | マーケットプレースで利用可能なプラグインを閲覧 |
| `copilot plugin install <name>@awesome-copilot` | マーケットプレースからインストール（`owner/repo`、`owner/repo:path`、Git URL も指定可能） |
| `copilot plugin list` | インストール済みプラグインと有効状態を表示 |
| `copilot plugin uninstall <name>` | インストール済みプラグインを削除 |
| `copilot --plugin-dir ./my-plugin` | 開発中にインストールせず、ディスクからプラグインを直接読み込む |

## ユーザー単位のインストール範囲とエンタープライズポリシー

- **ユーザー単位のみ**：インストール先は `~/.copilot/installed-plugins/` で、リポジトリ単位ではなく**マシン上のすべてのプロジェクト**に適用されます。
- **エンタープライズのガバナンス**：[[Copilot Managed Settings|Copilot の管理対象設定]]で、`extraKnownMarketplaces`（`autoUpdate` 対応）、`enabledPlugins`（`true` は自動インストールを強制、`false` は無効化）、`strictKnownMarketplaces`（`[]` はすべてのマーケットプレースをブロック）を使って制御します。

## 会社のベースラインを強制する

- **必須プラグイン**：`enabledPlugins` で `true` にしたプラグインは自動でインストールされ、ユーザーはローカルで無効化できません。`strictPluginOnlyCustomization` を使うと、選んだカスタマイズのカテゴリをプラグインと管理対象設定だけに制限できます。
- **対応クライアント（2026-12-02 時点）**：VS Code、Copilot CLI、Copilot アプリ、JetBrains、GitHub Actions 上のクラウドエージェントです。Visual Studio は対象外で、クラウドサンドボックスのセッションはこれらのプラグインキーに対応していません。
- **展開パターン**：会社のマーケットプレース（`.github/plugin/marketplace.json`）で共有のスキル、エージェント、連携をバージョン管理し、管理対象設定で必須プラグインと承認済みの取得元を選び、クライアントがプロジェクトをまたいで同じベースラインを読み込みます。ローカルでのインストールだけでは会社のベースラインは強制されません。
