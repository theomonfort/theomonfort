---
title: Moving to Copilot Access
titleEn: Copilot Access
summary: A new billing model where GitHub Enterprise includes access to Copilot. Users with a GHE license have a $0 Copilot seat charge, and AI usage is metered from the first use. What changes, how to prepare, and how to schedule the transition.
icon: 🎟️
color: magenta
order: 30.6
category: administration
related: ['usage-based-billing', 'license-management', 'cost-centers-and-budgets', 'governance']
links:
  - group: 📰 Recent Changelog
    label: "GitHub Enterprise now includes access to GitHub Copilot (2026-10-28)"
    url: https://github.blog/changelog/2026-10-28-github-enterprise-now-includes-access-to-github-copilot/
  - group: 📖 Official Documentation
    label: What's changing with GitHub Enterprise and Copilot billing
    url: https://docs.github.com/en/enterprise-cloud@latest/copilot/get-started/whats-changing-with-github-enterprise-and-copilot
  - group: 📖 Official Documentation
    label: Copilot billing for enterprises
    url: https://docs.github.com/en/copilot/concepts/billing-and-usage/organizations-and-enterprises/billing
  - group: 📖 Official Documentation
    label: Budgets for usage-based billing
    url: https://docs.github.com/en/enterprise-cloud@latest/copilot/concepts/billing-and-usage/organizations-and-enterprises/budgets
  - group: 📖 Official Documentation
    label: Managing Copilot network access
    url: https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/administer-copilot/manage-for-enterprise/manage-access/manage-network-access
  - group: 💰 How billing works
    label: Models and pricing for GitHub Copilot
    url: https://docs.github.com/en/enterprise-cloud@latest/copilot/reference/copilot-billing/models-and-pricing
  - group: 💰 How billing works
    label: Plans for GitHub Copilot
    url: https://docs.github.com/en/enterprise-cloud@latest/copilot/get-started/plans
  - group: 💬 Community
    label: GitHub Community discussion
    url: https://github.com/orgs/community/discussions/211016
---

## In a nutshell

<div class="hero-quote">
  <p>
    <strong>Copilot Access</strong> is a new billing model where GitHub Enterprise includes access to Copilot. Users with a GHE license have a <strong>$0 Copilot seat charge</strong>.
  </p>
  <p>
    In exchange there are no included AI credits: <strong>AI usage is metered from the first use</strong>. What you manage shifts from seat counts to budgets.
  </p>
</div>

## What changes? <a class="h2-doc" href="https://docs.github.com/en/enterprise-cloud@latest/copilot/get-started/whats-changing-with-github-enterprise-and-copilot" target="_blank" rel="noopener noreferrer">📖 Docs</a>

From seat-based plans with included AI credits to **no seat charge + fully metered usage** (**as of 2026-12-18**, list prices).

<div class="tbl-compact">

| Model | Seat charge per user / month | Included AI credits |
| --- | --- | --- |
| Copilot Business | $19 | 1,900 per user, pooled |
| Copilot Enterprise | $39 | 3,900 per user, pooled |
| **Copilot Access** (with a GHE license) | **$0** | **None** (metered from first use) |
| **Copilot Standalone** (no GHE license) | **$10** | **None** (metered from first use) |

</div>

- 🧠 Same features and models as **Copilot Enterprise** (within admin policies and budgets).
- 🔀 GHE-based access and Standalone **can be combined** in one enterprise. Business / Enterprise seats **cannot**, not even per org.

## What changes and what stays <a class="h2-doc" href="https://docs.github.com/en/enterprise-cloud@latest/copilot/get-started/whats-changing-with-github-enterprise-and-copilot" target="_blank" rel="noopener noreferrer">📖 Docs</a>

There is **one billing model for the whole enterprise**. All organizations switch together on the transition date.

<div class="admin-columns">
<div>

### ✅ Stays the same

- 👥 **Current Copilot users keep access.** Copilot is not auto-assigned to every GHE member. Add more users as usual by assigning members, teams, or orgs.
- 🔧 Policies, access settings, budgets, alerts, and usage reporting **stay in place**.
- 🎫 GHE licenses are **unchanged**.

</div>
<div>

### 🔄 Changes

- 💳 Business / Enterprise seat charges and **included AI credits go away**.
- 📈 AI usage such as Chat and agents is **billed from the first use**.
- 🌐 Traffic uses the **Copilot Enterprise endpoint**.
- ⚠️ Once it takes effect it is **irreversible** (you can reschedule or cancel before the date).

</div>
</div>

## What if the budget runs out? <a class="h2-doc" href="https://github.blog/changelog/2026-10-28-github-enterprise-now-includes-access-to-github-copilot/" target="_blank" rel="noopener noreferrer">📖 Docs</a>

With no included credits, the **budget** decides what users can do. An exhausted budget **never removes the seat**.

<div class="tbl-compact">

| Feature | With no budget left |
| --- | --- |
| ⌨️ Code completion, Next Edit Suggestions | ✅ **Keeps working** |
| 💬 Copilot Chat | ❌ Requires budget |
| 🔍 Copilot code review | ❌ Requires budget |
| ☁️ Copilot in the cloud (cloud agent, etc.) | ❌ Requires budget |
| 🎟️ Copilot seat | ✅ **Kept**. Resumes when budget is restored |

</div>

## Estimate your costs <a class="h2-doc" href="https://docs.github.com/en/enterprise-cloud@latest/copilot/get-started/whats-changing-with-github-enterprise-and-copilot#estimate-your-monthly-costs" target="_blank" rel="noopener noreferrer">📖 Docs</a>

Compare using the **same month, same users, and same usage**.

1. 🧾 **Current monthly cost**: Copilot license charges + metered usage charges from your billing records.
2. 📊 **Re-price all usage**: from the AI usage dashboard or export, price **all usage, including what the pooled allowance covered**, at the <a class="retro-link" href="https://docs.github.com/en/enterprise-cloud@latest/copilot/reference/copilot-billing/models-and-pricing" target="_blank" rel="noopener noreferrer">model rates ↗</a>. Not just overages.
3. 👤 **Standalone users × $10**: Copilot users without a GHE license.
4. ➕ **Add usage + Standalone charges** and compare with the current monthly cost.

> ⚠️ A lower seat charge **does not mean a lower total bill**. With no included credits, your monthly cost may go up or down depending on AI usage. Confirm account-specific pricing and terms with your account team.

## Prepare before the transition <a class="h2-doc" href="https://docs.github.com/en/enterprise-cloud@latest/copilot/get-started/whats-changing-with-github-enterprise-and-copilot#prepare-for-a-voluntary-transition" target="_blank" rel="noopener noreferrer">📖 Docs</a>

Before the transition date, check three settings that affect charges or connectivity.

<div class="tbl-compact">

| Check | What to do |
| --- | --- |
| 💰 **Raise budgets** | No more included AI credit pool: budgets sized for overages only will be **too low**. Raise them to cover **all AI usage**, from your estimate. Otherwise Chat, code review, and cloud stop when the budget runs out |
| 🤖 **AI credits paid usage** | Policy in the enterprise's **AI Controls**. Enabled by default. **If disabled, credit-consuming features stop working** |
| 🌐 **Network allowlist** | If you only allow `*.business.githubcopilot.com`, add `*.enterprise.githubcopilot.com` before the transition |

</div>

## Schedule the transition <a class="h2-doc" href="https://docs.github.com/en/enterprise-cloud@latest/copilot/get-started/whats-changing-with-github-enterprise-and-copilot#schedule-a-voluntary-transition" target="_blank" rel="noopener noreferrer">📖 Docs</a> <input type="checkbox" id="demo-copilot-access-schedule" class="demo-toggle" /><label class="h2-demo" for="demo-copilot-access-schedule">&#9658; DEMO</label>

<div class="demo-panel">
<label class="demo-scrim" for="demo-copilot-access-schedule" aria-label="Close demo steps"></label>
<div class="demo-window" role="group" aria-label="Demo steps">
<div class="demo-head"><span class="demo-tag">DEMO</span><span class="demo-name">Explore your transition</span><span class="demo-note">FOR PRESENTER ONLY</span><label class="demo-close" for="demo-copilot-access-schedule" aria-label="Close">&#10005;</label></div>
<ol class="demo-steps">
<li>
<p class="demo-step-title">OPEN LICENSING</p>
<p>Enterprise → <b>Billing and licensing</b> → <b>Licensing</b>.</p>
<p class="demo-out">The <b>GitHub Enterprise now includes access to GitHub Copilot</b> banner appears at the top right.</p>
</li>
<li>
<p class="demo-step-title">START THE WIZARD</p>
<p>Click <b>Explore your transition</b> at the end of the banner.</p>
<p class="demo-out">The 4-step <b>Transition plan</b> appears on the right.</p>
</li>
<li>
<p class="demo-step-title">REVIEW THE IMPACT</p>
<p><b>What is Copilot access?</b>: current plans vs seat charges after the transition. Go through <b>Understand the impact</b> and <b>Prepare for the change</b> with <b>Next</b>.</p>
</li>
<li>
<p class="demo-step-title">PICK A DATE</p>
<p><b>Transition date *</b>: e.g. <code class="demo-path">Jan 1, 2027</code>. Review <b>Member access</b> and <b>Your billing after transition</b>.</p>
<p class="demo-out">Only show the checkbox and <b>Schedule transition</b>. <b>Do not click, even on a demo enterprise</b> (confirming is an irreversible commercial agreement).</p>
</li>
</ol>
</div>
</div>

An **enterprise owner** starts from the enterprise's **Billing and licensing → Licensing** page.

1. 🏁 In the "GitHub Enterprise now includes access to GitHub Copilot" banner, click **Explore your transition**
2. 📘 Review **What is Copilot access?** → **Understand the impact** → **Prepare for the change**
3. 📅 In **Schedule transition**, pick a **Transition date**: always the **first day of a billing cycle** (next month or later)
4. ☑️ Check the acknowledgement checkbox, then click **Schedule transition**

Your current plan stays until that date, when Copilot Access replaces it across the enterprise.

> 📅 Example of available dates: **2027-01-01, 02-01, 03-01, 04-01** (**as of 2026-12-01**).

## Eligibility and FAQ <a class="h2-doc" href="https://docs.github.com/en/enterprise-cloud@latest/copilot/get-started/whats-changing-with-github-enterprise-and-copilot#who-is-eligible" target="_blank" rel="noopener noreferrer">📖 Docs</a>

Transitioning is **voluntary**. Enterprises on Business / Enterprise do not switch automatically (**as of 2026-12-18**).

<div class="tbl-compact">

| Question | Answer |
| --- | --- |
| 🤝 Who can use it? | GHEC customers with a GitHub or Microsoft account team (since 2026-10-28). Self-serve opens in stages |
| 🚫 Not eligible? | Orgs on GitHub Free / Team, and self-service GHEC trials |
| 🔘 No button? | Self-scheduling isn't enabled for your enterprise. Ask your account team to confirm eligibility and coordinate |
| 🗓️ Change the date? | You can **reschedule or cancel** before the transition date |
| 🧾 Business / Enterprise? | **Still available** for new and existing enterprises. You don't have to move |

</div>
