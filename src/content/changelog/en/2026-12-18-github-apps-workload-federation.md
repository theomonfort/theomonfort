---
title: "Use a GitHub App from Actions without a private key"
date: "2026-12-18"
summary: "A trusted Actions workflow can exchange its OIDC token for a GitHub App installation access token without storing a private key."
category: actions
status: "Public preview"
source: "https://github.blog/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials/"
---

Workflows use GitHub Apps to reach resources the `GITHUB_TOKEN` can't access, such as another repository in the same organization.

### Before: Private key in Actions secrets

```mermaid
sequenceDiagram
    participant Admin as Admin
    participant App as GitHub App X settings
    participant Secrets as Actions secrets
    participant WF as Workflow (repo A)
    participant GH as GitHub
    participant B as repo B

    Note over Admin,Secrets: One-time setup
    Admin->>App: Install App in org with read access to repo B
    Admin->>App: Generate private key (.pem)
    Admin->>Secrets: Add private key manually

    Note over WF,B: Each run
    WF->>Secrets: Read private key
    WF->>GH: Identify as App X with a signed JWT
    GH->>App: Look up public key and permissions
    GH->>GH: Is the signature valid?
    GH-->>WF: Installation access token (1 hour)
    WF->>B: Read using the token
```

- You had to add the GitHub App's private key (.pem) to Actions secrets manually and rotate it regularly.
- Anyone with this private key could impersonate the app and mint tokens from anywhere, with no time limit.

### After: OIDC and a workload federation policy

```mermaid
sequenceDiagram
    participant Admin as Admin
    participant App as GitHub App X settings
    participant WF as Workflow (repo A)
    participant OIDC as GitHub OIDC
    participant GH as GitHub
    participant B as repo B

    Note over Admin,App: One-time setup
    Admin->>App: Install App in org with read access to repo B
    Admin->>App: Create policy: deploy.yml, repo A, main, push

    Note over WF,B: Each run
    WF->>OIDC: Request ID token
    OIDC-->>WF: Signed token for deploy.yml, repo A, main, push
    WF->>GH: Present ID token to request an App X token
    GH->>App: Look up policy and permissions
    GH->>GH: Does the token match the policy?
    GH-->>WF: Match: Installation access token (1 hour)
    WF->>B: Read using the token
```

- You just register a workload federation policy (repository, workflow file, branch, events) on the GitHub App.
- No private key needs to be stored anymore.
- Issued tokens are short-lived (OIDC token: minutes, installation access token: up to 1 hour).

### Setup and preview limits

Use `actions/create-github-app-token@v3` (or pin v3.5.0 or later). Set `client-id`, omit `private-key`, and grant `id-token: write` alongside any other permissions the job needs, such as `contents: read`. See the [setup guide](https://docs.github.com/actions/how-tos/secure-your-work/security-harden-deployments/workload-federation-in-github-apps).

An organization owner or app manager creates the policy.

*Currently in public preview, limited to private, organization-owned GitHub Apps (installable only on their owning organization) and workflows in that same organization.* GitHub Actions is the only supported issuer. Each app can have up to 10 policies, each covering one workflow file in one repository on one branch.
