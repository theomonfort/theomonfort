---
title: "Copilot app で Word、Excel、PowerPoint を扱えるように"
date: "2026-12-09"
summary: "会話の横のキャンバスで Office ファイルを開き、自分で編集したり、Copilot に作成や変更を依頼したりできます。"
category: copilot
status: "パブリックプレビュー"
source: "https://blog.github.com/changelog/2026-12-09-create-and-edit-word-excel-and-powerpoint-files-in-the-github-copilot-app/"
demoLinks:
  - label: "Docs → Copilot app で Office ファイルを扱う"
    url: "https://docs.github.com/copilot/how-tos/github-copilot-app/working-with-office-files"
demo:
  - "Copilot app の Accounts → Sign in with Microsoft でサインインする。"
  - "依頼する：プロジェクト予算を管理する Excel ブックを作成してください。列はカテゴリ、予算、実績、残額にしてください。ファイルがキャンバスで開く。"
  - "合計行の追加などの変更を依頼し、キャンバスで自分でもセルを編集する。"
---

### 覚えておきたいこと

- **何ができるか**：Word、Excel、PowerPoint のファイルが会話の横のキャンバスで開きます。自分で編集することも、Copilot に変更を依頼することもでき、共同編集者の変更もリアルタイムで見られます。
- **ファイルはクラウド上**：キャンバスで開けるのは OneDrive または SharePoint のファイルだけです。ローカルファイルの場合は、別のコピーを OneDrive にアップロードするか確認されます（最大 12 MiB）。ローカルの元ファイルは変更されません。新しいファイルは OneDrive に保存されます。
- **ライセンス**：Microsoft 365 ライセンスでは、ファイルを開いて自分で編集できます。Copilot にファイルを作成・編集させるには **Microsoft 365 Copilot** ライセンスが必要です。
- **データの共有**：Copilot がファイルを作成・編集するときは、それまでの会話とツールのコンテキストと一緒に Microsoft 365 Copilot エージェントへ引き継がれます。Microsoft 365 の権限と規約が適用されます。
- **ポリシー**：**Built-in Office plugins for the GitHub Copilot app** ポリシーで制御します。プレビュー中は Copilot の個人向けプランでは既定でオン、Copilot Business / Enterprise ではオフです。

[Playbook：Copilot app（スライド 5）](https://theomonfort.github.io/theomonfort/playbook/copilot-app/?present=1&slide=5)
