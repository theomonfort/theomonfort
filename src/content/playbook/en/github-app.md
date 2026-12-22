---
title: GitHub App
titleEn: GitHub App
summary: A bot that belongs to your organization, not a person. It reacts to events, works with fine-grained permissions, and powers tools like Dependabot. Covers workload federation (public preview), which lets Actions workflows use an app without a private key.
icon: 🧩
color: green
order: 19.8
category: operate
related: ['operational-tools', 'github-actions', 'governance']
links:
  - group: 📖 Official Documentation
    label: About GitHub Apps
    url: https://docs.github.com/en/apps/overview
  - group: 📖 Official Documentation
    label: Workload federation in GitHub Apps
    url: https://docs.github.com/actions/how-tos/secure-your-work/security-harden-deployments/workload-federation-in-github-apps
  - group: 📖 Official Documentation
    label: actions/create-github-app-token
    url: https://github.com/actions/create-github-app-token
  - group: 📰 Recent Changelog
    label: GitHub Apps now trust Actions workflows as credentials
    url: https://github.blog/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials/
---

## In a nutshell

<div class="hero-quote hero-quote-green">
  <p>
    A <strong>GitHub App</strong> is a <strong>bot that belongs to your organization</strong>, not to a person.
  </p>
  <p>
    It <strong>reacts to events</strong> and <strong>acts on GitHub</strong> with only the permissions it needs, and keeps working when people leave.
  </p>
</div>

## What a GitHub App can do <a class="h2-doc" href="https://docs.github.com/en/apps/creating-github-apps/about-creating-github-apps/deciding-when-to-build-a-github-app" target="_blank" rel="noopener noreferrer">📖 Docs</a>

<div class="app-cards">
<div class="app-card"><span class="app-card-icon" aria-hidden="true">🤖</span><b>Not tied to a person</b><p>Uses no seat and keeps working when the installer leaves. Preferred over PATs for automation.</p></div>
<div class="app-card"><span class="app-card-icon" aria-hidden="true">🔐</span><b>Fine-grained access</b><p>Only the permissions it requests, such as read-only contents, on the repositories chosen at install.</p></div>
<div class="app-card"><span class="app-card-icon" aria-hidden="true">📡</span><b>Built-in webhooks</b><p>Receives events (push, pull request, issue, workflow run) from every repository it can access, and acts on them.</p></div>
<div class="app-card"><span class="app-card-icon" aria-hidden="true">✅</span><b>Check runs</b><p>Only GitHub Apps can create check runs, with annotations shown on the pull request.</p></div>
<div class="app-card"><span class="app-card-icon" aria-hidden="true">👤</span><b>On behalf of a user</b><p>With a user access token, it can only do what both the app and the user are allowed to do.</p></div>
<div class="app-card"><span class="app-card-icon" aria-hidden="true">📈</span><b>Scalable rate limits</b><p>5,000 requests/hour, scaling up to 12,500 with repositories and users. 15,000 on GitHub Enterprise Cloud (as of 2026-12-21).</p></div>
</div>

## Where you meet GitHub Apps <a class="h2-doc" href="https://docs.github.com/en/apps/using-github-apps/about-using-github-apps" target="_blank" rel="noopener noreferrer">📖 Docs</a>

<div class="app-where">
<div class="app-col">
<p class="app-col-title">Install scope</p>
<div class="app-card"><span class="app-card-icon" aria-hidden="true">🏢</span><b>Private app</b><p>Installable only on the account that owns it. Good for internal automation.</p></div>
<div class="app-card"><span class="app-card-icon" aria-hidden="true">🌐</span><b>Public app</b><p>Any organization can install it on chosen repositories. Can be listed on GitHub Marketplace.</p></div>
<p class="app-tip"><code>GITHUB_TOKEN</code> stays in its own repository. For others, use your own app.</p>
</div>
<div class="app-col">
<p class="app-col-title">Apps you probably already use</p>
<div class="app-examples">
<div class="app-card"><span class="app-card-icon" aria-hidden="true">🛡️</span><b>Dependabot</b><p>Opens dependency update pull requests.</p></div>
<div class="app-card"><span class="app-card-icon" aria-hidden="true">🔄</span><b>Renovate</b><p>Automated dependency updates.</p></div>
<div class="app-card"><span class="app-card-icon" aria-hidden="true">💬</span><b>Slack / Teams for GitHub</b><p>Notifications and actions from chat.</p></div>
<div class="app-card"><span class="app-card-icon" aria-hidden="true">⚙️</span><b>GitHub Actions</b><p>Enabling Actions installs an app on the repository. The <code>GITHUB_TOKEN</code> is its installation access token.</p></div>
</div>
</div>
</div>

## Authenticate from Actions without a private key <a class="h2-doc" href="https://docs.github.com/actions/how-tos/secure-your-work/security-harden-deployments/workload-federation-in-github-apps" target="_blank" rel="noopener noreferrer">📖 Docs</a>

<div class="flow-switch">
<input type="radio" name="gh-app-flow" id="gh-app-flow-before" class="flow-radio flow-radio-before" checked />
<input type="radio" name="gh-app-flow" id="gh-app-flow-after" class="flow-radio flow-radio-after" />
<div class="flow-bar"><div class="flow-tabs" role="group" aria-label="Diagram to show"><label for="gh-app-flow-before">Before</label><label for="gh-app-flow-after">After<span class="flow-badge">Public preview, Dec 18, 2026</span></label></div></div>
<div class="flow-panels">
<div class="flow-panel flow-panel-before">
<div class="seq-scroll">
<div class="seq" role="img" aria-label="Before: authentication flow" style="--seq-n:6">
<div class="seq-actor" style="grid-row:1;grid-column:1/3">Admin</div>
<div class="seq-actor" style="grid-row:1;grid-column:3/5">GitHub App X<br>settings</div>
<div class="seq-actor" style="grid-row:1;grid-column:5/7">Actions<br>secrets</div>
<div class="seq-actor" style="grid-row:1;grid-column:7/9">Workflow<br>(repo A)</div>
<div class="seq-actor" style="grid-row:1;grid-column:9/11">GitHub</div>
<div class="seq-actor" style="grid-row:1;grid-column:11/13">repo B</div>
<div class="seq-note" style="grid-row:2;grid-column:1/7">One-time setup</div>
<div class="seq-msg seq-wrap seq-r" style="grid-row:3;grid-column:1/5;--seq-k:4"><span>Install App in org, read access to repo B</span></div>
<div class="seq-msg seq-wrap seq-r" style="grid-row:4;grid-column:1/5;--seq-k:4"><span>Generate private key (.pem)</span></div>
<div class="seq-msg seq-wrap seq-r" style="grid-row:5;grid-column:1/7;--seq-k:6"><span>Add private key manually</span></div>
<div class="seq-note" style="grid-row:6;grid-column:7/13">Each run</div>
<div class="seq-msg seq-l" style="grid-row:7;grid-column:5/9;--seq-k:4"><span>Read private key</span></div>
<div class="seq-msg seq-r" style="grid-row:8;grid-column:7/11;--seq-k:4"><span>Identify as App X with a signed JWT</span></div>
<div class="seq-msg seq-l" style="grid-row:9;grid-column:3/11;--seq-k:8"><span>Look up public key and permissions</span></div>
<div class="seq-msg seq-self" style="grid-row:10;grid-column:9/13"><span>Is the signature valid?</span></div>
<div class="seq-msg seq-l seq-ret" style="grid-row:11;grid-column:7/11;--seq-k:4"><span>Installation access token (1 hour)</span></div>
<div class="seq-msg seq-r" style="grid-row:12;grid-column:7/13;--seq-k:6"><span>Read using the token</span></div>
</div>
</div>

<div class="flow-notes">

- You had to add the GitHub App's private key (.pem) to Actions secrets manually and rotate it regularly.
- Anyone with this private key could impersonate the app and mint tokens from anywhere, with no time limit.

</div>
</div>
<div class="flow-panel flow-panel-after">
<div class="seq-scroll">
<div class="seq" role="img" aria-label="After: authentication flow" style="--seq-n:6">
<div class="seq-actor" style="grid-row:1;grid-column:1/3">Admin</div>
<div class="seq-actor" style="grid-row:1;grid-column:3/5">GitHub App X<br>settings</div>
<div class="seq-actor" style="grid-row:1;grid-column:5/7">Workflow<br>(repo A)</div>
<div class="seq-actor" style="grid-row:1;grid-column:7/9">GitHub<br>OIDC</div>
<div class="seq-actor" style="grid-row:1;grid-column:9/11">GitHub</div>
<div class="seq-actor" style="grid-row:1;grid-column:11/13">repo B</div>
<div class="seq-note" style="grid-row:2;grid-column:1/5">One-time setup</div>
<div class="seq-msg seq-wrap seq-r" style="grid-row:3;grid-column:1/5;--seq-k:4"><span>Install App in org, read access to repo B</span></div>
<div class="seq-msg seq-wrap seq-r" style="grid-row:4;grid-column:1/5;--seq-k:4"><span>Create policy: deploy.yml, repo A, main, push</span></div>
<div class="seq-note" style="grid-row:5;grid-column:5/13">Each run</div>
<div class="seq-msg seq-r" style="grid-row:6;grid-column:5/9;--seq-k:4"><span>Request ID token</span></div>
<div class="seq-msg seq-l seq-ret" style="grid-row:7;grid-column:5/9;--seq-k:4"><span>Signed token for deploy.yml, repo A, main, push</span></div>
<div class="seq-msg seq-r" style="grid-row:8;grid-column:5/11;--seq-k:6"><span>Request App X token, present ID token</span></div>
<div class="seq-msg seq-l" style="grid-row:9;grid-column:3/11;--seq-k:8"><span>Look up policy and permissions</span></div>
<div class="seq-msg seq-self" style="grid-row:10;grid-column:9/13"><span>Does it match the policy?</span></div>
<div class="seq-msg seq-l seq-ret" style="grid-row:11;grid-column:5/11;--seq-k:6"><span>Match: Installation access token (1 hour)</span></div>
<div class="seq-msg seq-r" style="grid-row:12;grid-column:5/13;--seq-k:8"><span>Read using the token</span></div>
</div>
</div>

<div class="flow-notes">

- You just register a workload federation policy (repository, workflow file, branch, events) on the GitHub App.
- No private key needs to be stored anymore.
- Issued tokens are short-lived (OIDC token: minutes, installation access token: up to 1 hour).

</div>
</div>
</div>
</div>
