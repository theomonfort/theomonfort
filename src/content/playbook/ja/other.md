---
title: Other
titleEn: Other
summary: まだ専用カテゴリーがない Enterprise 管理トピックをまとめる。
icon: 🗂️
color: magenta
order: 31.5
category: administration
related: ['governance', 'migrations']
links:
  - group: 📖 PAT
    label: Enterprise の PAT ポリシー
    url: https://docs.github.com/ja/enterprise-cloud@latest/admin/enforcing-policies/enforcing-policies-for-your-enterprise/enforcing-policies-for-personal-access-tokens-in-your-enterprise
  - group: 📖 PAT
    label: Enterprise の認証情報を確認する
    url: https://docs.github.com/ja/enterprise-cloud@latest/admin/managing-iam/respond-to-incidents/reviewing-credentials-in-your-enterprise
  - group: 📖 PAT
    label: GitHub Enterprise Importer のアクセス要件
    url: https://docs.github.com/ja/enterprise-cloud@latest/migrations/using-github-enterprise-importer/migrating-between-github-products/managing-access-for-a-migration-between-github-products
  - group: 📖 Proof of Presence
    label: Proof of Presence を構成する
    url: https://docs.github.com/ja/enterprise-cloud@latest/admin/configuring-settings/hardening-security-for-your-enterprise/configuring-proof-of-presence
  - group: 📖 Proof of Presence
    label: Sudo mode
    url: https://docs.github.com/ja/enterprise-cloud@latest/authentication/keeping-your-account-and-data-secure/sudo-mode
  - group: 📰 Recent Changelog
    label: "認証情報一覧のエクスポート (2026-09-21)"
    url: https://github.blog/changelog/2026-09-21-github-enterprise-adds-credential-inventory-exports/
  - group: 📰 Recent Changelog
    label: "Proof of Presence (2026-09-24)"
    url: https://github.blog/changelog/2026-09-24-require-proof-of-presence-for-high-impact-actions/
---

## 一言で

<div class="hero-quote hero-quote-admin">
  <p>
    <strong>専用カテゴリーがまだない管理トピック</strong>を集約。PAT のアクセス制御や、重要な操作の前の本人確認を扱う。
  </p>
</div>

## Personal access tokens <a class="h2-doc" href="https://docs.github.com/ja/enterprise-cloud@latest/admin/enforcing-policies/enforcing-policies-for-your-enterprise/enforcing-policies-for-personal-access-tokens-in-your-enterprise" target="_blank" rel="noopener noreferrer">📖 Docs</a>

| | Enterprise でできること |
| --- | --- |
| <strong class="whitespace-nowrap">🚫 Classic</strong> | Org へのアクセスを制限。**発行は止めず**、public リソースは利用可。 |
| <strong class="whitespace-nowrap">✅ Fine-grained</strong> | 対象 repo と権限を限定し、Org owner の承認を必須にできる。 |
| <strong class="whitespace-nowrap">📊 棚卸し</strong> | 有効な両 PAT の件数を確認し、認証情報の一覧を CSV で出力。 |

**ポリシー:** Enterprise → Policies → Personal access tokens  
**棚卸し:** Enterprise → Settings → Authentication security → Credentials

> ⚠️ **GEI** は classic PAT を使うため、アクセス制限で移行できなくなる。

## Proof of Presence <a class="h2-doc" href="https://docs.github.com/ja/enterprise-cloud@latest/admin/configuring-settings/hardening-security-for-your-enterprise/configuring-proof-of-presence" target="_blank" rel="noopener noreferrer">📖 Docs</a>

有効化すると、保護対象の重要な操作の前に **IdP で本人を確認**する。

| | 内容 |
| --- | --- |
| <strong class="whitespace-nowrap">🔑 操作</strong> | PAT の作成、Webhook 編集、セキュリティ設定の変更など。 |
| <strong class="whitespace-nowrap">🪪 確認</strong> | IdP で **Re-authentication** または **MFA**。sudo session 中は確認を再利用。 |
| <strong class="whitespace-nowrap">🏢 対象</strong> | Microsoft Entra ID の SSO。EMU は SAML / OIDC に対応。公開プレビュー（2026-12-07 時点）。 |

**設定:** Enterprise → Settings → Authentication security → Proof of presence
