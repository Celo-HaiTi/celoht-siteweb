# Security Policy

## Reporting a Vulnerability

Please **don't** open a public GitHub issue for a security vulnerability.

- **Email**: security@celoht.com
- **GitHub Security Advisories**: use ["Report a vulnerability"](https://github.com/Celo-HaiTi/celoht-siteweb/security/advisories/new)

## Response Timeline

| Step                | Target           |
| ------------------- | ---------------- |
| Acknowledge receipt | 48 hours         |
| Initial assessment  | 5 business days  |
| Remediation plan    | 10 business days |

## Scope

This repository deploys a static-first Next.js website with no database or
user authentication. Source also contains a dynamic newsletter route, which
GitHub Pages does not execute; it requires an approved server host and
newsletter service. Relevant scope includes:

- Cross-site scripting (XSS) or content-injection vectors
- Dependency vulnerabilities (tracked by Dependabot, dependency review, and
  `npm audit` in CI)
- Misconfigured security headers or Content Security Policy (see
  `public/_headers` and the hosting provider)
- Service worker cache-poisoning or scope issues (`public/sw.js`)
- Supply-chain issues in the GitHub Actions workflows

## Security Practices

- `public/_headers` declares headers for compatible static hosts. GitHub Pages
  does not apply it; a read-only production check on 2027-01-01 found the
  intended response headers absent. Treat them as unconfigured until verified
  at the production host or CDN.
- CodeQL, Gitleaks, dependency review, Dependabot, and `npm audit` are
  configured in repository workflows. Native GitHub secret scanning,
  push-protection, branch rules, and environment approvals require separate
  repository-settings verification.
- Newsletter credentials, if configured on a compatible dynamic host, must be
  server-only `NEWSLETTER_API_URL` and `NEWSLETTER_API_KEY` values. Never use a
  `NEXT_PUBLIC_*` variable for a private credential.
- The service worker only caches a small, explicit allowlist of static
  assets and never intercepts non-GET requests.

## Out of Scope

The security of the Celo network, the Valora application, the CeloHT
dApp, and the flagship repository's infrastructure are out of scope
here - see their respective `SECURITY.md` files.

## Supported Versions

Only the `main` branch (the live production deployment) receives
security fixes.
