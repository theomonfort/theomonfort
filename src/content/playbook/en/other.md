---
title: Other
titleEn: Other
summary: Enterprise administration topics that do not yet have their own category.
icon: 🗂️
color: magenta
order: 31.5
category: administration
related: ['governance', 'migrations']
links:
  - group: 📖 PAT
    label: Enterprise PAT policies
    url: https://docs.github.com/en/enterprise-cloud@latest/admin/enforcing-policies/enforcing-policies-for-your-enterprise/enforcing-policies-for-personal-access-tokens-in-your-enterprise
  - group: 📖 PAT
    label: Review enterprise credentials
    url: https://docs.github.com/en/enterprise-cloud@latest/admin/managing-iam/respond-to-incidents/reviewing-credentials-in-your-enterprise
  - group: 📖 PAT
    label: GitHub Enterprise Importer access requirements
    url: https://docs.github.com/en/enterprise-cloud@latest/migrations/using-github-enterprise-importer/migrating-between-github-products/managing-access-for-a-migration-between-github-products
  - group: 📖 Proof of Presence
    label: Configure Proof of Presence
    url: https://docs.github.com/en/enterprise-cloud@latest/admin/configuring-settings/hardening-security-for-your-enterprise/configuring-proof-of-presence
  - group: 📖 Proof of Presence
    label: Sudo mode
    url: https://docs.github.com/en/enterprise-cloud@latest/authentication/keeping-your-account-and-data-secure/sudo-mode
  - group: 📰 Recent Changelog
    label: "Credential inventory exports (2026-09-21)"
    url: https://github.blog/changelog/2026-09-21-github-enterprise-adds-credential-inventory-exports/
  - group: 📰 Recent Changelog
    label: "Proof of Presence (2026-09-24)"
    url: https://github.blog/changelog/2026-09-24-require-proof-of-presence-for-high-impact-actions/
---

## In a nutshell

<div class="hero-quote hero-quote-admin">
  <p>
    A home for <strong>administration topics without a dedicated category yet</strong>, from PAT access controls to identity checks for high-impact actions.
  </p>
</div>

## Personal access tokens <a class="h2-doc" href="https://docs.github.com/en/enterprise-cloud@latest/admin/enforcing-policies/enforcing-policies-for-your-enterprise/enforcing-policies-for-personal-access-tokens-in-your-enterprise" target="_blank" rel="noopener noreferrer">📖 Docs</a>

| | Enterprise controls |
| --- | --- |
| <strong class="whitespace-nowrap">🚫 Classic</strong> | Restrict access to orgs. **Creation remains allowed**, and public resources stay accessible. |
| <strong class="whitespace-nowrap">✅ Fine-grained</strong> | Limit repositories and permissions; require approval by an org owner. |
| <strong class="whitespace-nowrap">📊 Inventory</strong> | See active PAT counts and export the credential inventory as CSV. |

**Policies:** Enterprise → Policies → Personal access tokens  
**Inventory:** Enterprise → Settings → Authentication security → Credentials

> ⚠️ **GEI** uses classic PATs, so restricting their access blocks migrations.

## Proof of Presence <a class="h2-doc" href="https://docs.github.com/en/enterprise-cloud@latest/admin/configuring-settings/hardening-security-for-your-enterprise/configuring-proof-of-presence" target="_blank" rel="noopener noreferrer">📖 Docs</a>

When enabled, require an **IdP identity check** before protected high-impact actions.

| | Details |
| --- | --- |
| <strong class="whitespace-nowrap">🔑 Actions</strong> | Creating PATs, editing webhooks, changing security settings, and more. |
| <strong class="whitespace-nowrap">🪪 Check</strong> | **Re-authentication** or **MFA** through the IdP, reused during the sudo session. |
| <strong class="whitespace-nowrap">🏢 Scope</strong> | Microsoft Entra ID SSO; EMU supports SAML / OIDC. Public preview as of 2026-12-07. |

**Settings:** Enterprise → Settings → Authentication security → Proof of presence
