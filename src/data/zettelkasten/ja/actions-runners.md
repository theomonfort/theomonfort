---
title: "Actions ランナー"
---

**Actions ランナー**は、[[GitHub Actions]] の [[Workflows & Triggers]] でジョブを実行するマシンです。

## 一時的なライフサイクル

ホスト型ランナーでは、各ジョブは**クローン → 実行 → 破棄**の順に進みます。`actions/checkout` がクリーンな `$GITHUB_WORKSPACE` にリポジトリをクローンし、ステップを実行し、ログとチェック結果を [[GitHub]] に送信してから VM を破棄します。これにより、古い状態が次の実行に持ち越されません（ファイルを保持する場合は [[Actions Cache & Artifacts]] を使用します）。

## ランナーの選択肢

- **GitHub ホスト型の標準ランナー**: GitHub が管理、パッチ適用する Linux、Windows、macOS の VM です。パブリックリポジトリでは無料、プライベートリポジトリでは [[Actions Compute & Budgets]] に基づく従量課金です。
- **Larger Runners**: より多くの CPU やメモリ、GPU、または固定 IP を備えたホスト型マシンで、Team と Enterprise Cloud で利用できます。**カスタムイメージ**から起動でき、`snapshot:` キーワードを持つジョブ（`copilot-setup-steps.yml` でも使用可能）が成功するたびに新しいイメージバージョンを作成するため、ツールがインストール済みの状態で始まります（2026-03-26 GA）。イメージのストレージは Team 75 GB、Enterprise Cloud 150 GB が含まれ、超過分は $0.07/GB-month で、保持しているすべてのイメージバージョンの GB 時間で計測されます。実行のたびにバージョンが増えるため、古いバージョンを削除する保持ポリシーを設定するとコストを抑えられます。
- **セルフホストランナーと ARC**: 自社ネットワークで管理するマシン、または **Actions Runner Controller（ARC）**で Kubernetes 上に自動スケールするマシンです。Actions のコンピューティング料金なしで、[[CodeQL]] のビルドや [[Third-Party SARIF]] のスキャンに必要なプライベートインフラへアクセスできます。
