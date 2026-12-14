---
title: "Decision models：Copilot CLI と SDK で、はい／いいえ・選択・スコアを一発で判定"
date: "2026-12-12"
summary: "エージェントを動かす前の振り分けや分類を、チャットのターンを使わずに判定できます。回答ごとの確率も返るので、スクリプトで閾値を決めて分岐できます。"
category: copilot
status: "パブリックプレビュー"
source: "https://blog.github.com/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/"
demoLinks:
  - label: "Copilot SDK（decisions.ask）"
    url: "https://github.com/microsoft/copilot-sdk"
demo:
  - "ターミナルで `export COPILOT_CLI_ENABLED_FEATURE_FLAGS=DECISIONS_API` を設定し、issue 本文をパイプで渡して `copilot -p \"Classify this issue\" --decision choice --choice bug --choice feature --choice question --output-format json` を実行。返ってくる JSON の answer.value と probabilities（各選択肢の確率）を見せる。"
---

### Decision model とは？

Sol や Astra のような**チャット用モデルではありません**。文脈（issue 本文、diff、メールなど）と**選択肢の決まった質問**を渡すと、答えと**各選択肢の確率**だけを返す専用モデルです。文章の生成、ツール呼び出し、エージェントループは行いません。

- **質問の種類**：はい／いいえ（boolean）、選択肢から 1 つ（choice）、段階評価（score、SDK のみ）
- **モデル**：`gpt-6-luna-decisions`、`microsoft-decision-1-1` など。SDK の `models.list` で一覧と既定モデルを確認できます。手元のアカウントでは既定が `gpt-6-luna-decisions` でした（2026-12-14 時点）。
- **使い方の考え方**：decision model で**次の一手を選び**、実際の作業は通常のモデルやエージェントに任せます。

### 例 1：issue を分類する（CLI）

```sh
export COPILOT_CLI_ENABLED_FEATURE_FLAGS=DECISIONS_API

gh issue view 42 --json title,body --jq '.title + "\n" + .body' \
  | copilot -p "Classify this issue" \
      --decision choice --choice bug --choice feature --choice question \
      --output-format json
```

```json
{"type":"decision.result","model":"gpt-6-luna-decisions",
 "answer":{"kind":"choice","value":"bug","confidence":1,"tied":false,
   "probabilities":[{"value":"bug","probability":1},{"value":"feature","probability":0},{"value":"question","probability":0}]}}
```

パイプで渡した標準入力が文脈になります。`value` でラベルを付け、`confidence` が低いものや `tied` が true のものは人に回します。

### 例 2：高いエージェントを動かす前のゲート（CLI）

```sh
answer=$(gh pr diff 123 | copilot -p "Does this diff change authentication or permissions?" --decision boolean)

if [ "$answer" = "yes" ]; then
  copilot -p "Review PR #123 for security regressions" --allow-all-tools
fi
```

テキスト出力では `yes` / `no` だけが返るので、シェルでそのまま分岐できます。関係ない PR では重いレビューを走らせません。

### 例 3：1 つの文脈に最大 32 問（SDK）

```ts
import { CopilotClient } from "@microsoft/copilot-sdk";

const client = new CopilotClient({ mode: "coding-agent" });
await client.start();

const { answers } = await client.rpc.decisions.ask({
  context: { kind: "text", text: changelogEntry },
  questions: [
    { name: "cli", kind: "boolean", instructions: "Does this change affect the Copilot CLI playbook entry?" },
    { name: "security", kind: "boolean", instructions: "Does this change affect the secret scanning playbook entry?" },
    { name: "impact", kind: "score", instructions: "How much does this change matter to enterprise admins?",
      levels: [{ label: "Low" }, { label: "Medium" }, { label: "High" }] },
  ],
});
await client.stop();
```

新しい changelog 1 件に対して「どのプレイブック項目に影響するか」を一度に聞き、影響ありの項目だけをエージェントに更新させる、といった**前段のフィルタ**に向いています。

### 利用条件と注意点

- **対象**：すべての Copilot プランで**パブリックプレビュー**。プログラム／ヘッドレス利用専用で、**対話型のモデルピッカーには表示されません**。Copilot アプリでも、ターミナル、スキル、オートメーションから CLI 経由で呼び出す形になります。
- **CLI は機能フラグが必要**：`COPILOT_CLI_ENABLED_FEATURE_FLAGS=DECISIONS_API`。CLI は boolean と choice のみ、score は SDK で使います。
- **料金**：2026-12-14 時点で専用の価格は公開されていません。SDK はリクエストごとのトークン使用量を返します。
- **確率は振り分けの目安**です。正解の保証ではないので、重要な判断には人の確認を残してください。
