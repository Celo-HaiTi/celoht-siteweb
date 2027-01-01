# CeloHT Website Technical Audit

- **Assessment date:** 2027-01-01
- **Repository:** `Celo-HaiTi/celoht-siteweb`
- **Scope:** Public CeloHT website source, CI/deployment configuration,
  generated static export, and read-only checks of `https://celoht.com/`.

## Architecture and trust boundaries

This repository builds a Next.js App Router static export and publishes it to
GitHub Pages. It serves public localized pages, navigation/search, static
assets, a service worker, SEO endpoints, and client-side public market data.
The separately operated dApp is linked from the site but is not implemented
here.

There is no site authentication/session system, database, file upload, wallet
signing, private user data, or privileged user operation in this repository.
A dynamic newsletter handler is present in source, but static export does not
publish it; the production GET check returned 404. No newsletter POST or
subscriber data was sent.

Trust boundaries include GitHub Pages, browser-executed content, the public
market-data service, a future newsletter provider if one is configured, and
the separately operated application.

## Findings and disposition

| ID    | Severity                   | Finding                                                                                                           | Disposition                                                                                                                                                                                                  |
| ----- | -------------------------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| F-001 | High                       | Deployment workflow previously permitted insufficiently constrained privileged CI runs.                           | Fixed in workflow source: successful trusted `main` CI required, deploy permissions scoped to deploy job, Actions pinned to SHAs. `actionlint` passes; GitHub execution/settings still require verification. |
| F-002 | Medium                     | Newsletter handler accepted unbounded/weakly validated input and could return provider error details.             | Fixed in source: bounded JSON, strict input validation, HTTPS-only provider URL, no redirects, timeout, generic errors, no-store responses, bounded hashed per-email throttle. Five focused tests pass.      |
| F-003 | Low                        | Production response headers are not enforced by GitHub Pages.                                                     | Open: live responses still lack CSP, HSTS, frame protection, nosniff, Referrer-Policy, and Permissions-Policy. Requires an approved header-capable host/CDN.                                                 |
| F-004 | Low (latent functionality) | Newsletter handler is not served by the static host; its component is not currently referenced by rendered pages. | Open: do not present subscription as available without an approved server-side endpoint and abuse controls.                                                                                                  |
| F-005 | Low                        | JSON-LD strings were inserted into raw script elements without escaping script terminators.                       | Fixed with a shared safe serializer and regression test. Current values are repository-controlled; no externally controllable production payload was demonstrated.                                           |

## Verification completed

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm run format:check` — passed.
- `npm run test` — passed: 20 files, 60 tests.
- Playwright — passed: 216 tests across Chromium, WebKit, and mobile Chromium,
  against the generated static export.
- `npm run build` — passed; 505 route variants generated.
- SEO/export validation — passed: 52 localized routes, official logo assets,
  260 sitemap URLs, canonical/hreflang metadata, robots policy, and 41,698
  internal page/asset references.
- `npm audit` — 0 vulnerabilities.
- Gitleaks — no findings in 263 Git commits or scanned current source/workflow/
  documentation/configuration files; scanner output was redacted.
- Semgrep `p/security-audit` — 0 findings across 126 source targets.
- `actionlint` — completed without workflow errors.
- Lighthouse local export: performance/accessibility/best-practices/SEO scores
  were `/` 69/97/100/100, `/about/` 89/100/100/100, `/security/`
  97/100/100/100. Accessibility/SEO assertions passed; performance warnings
  remain for `/` and `/about/`.
- OWASP ZAP passive baseline on local export — 141 URLs; 61 checks passed, 7
  warnings, 0 new fail alerts. Warnings include absent security headers and
  static-content caching. This is not an active penetration test.

Production checks were read-only: HTTP redirects to HTTPS; the homepage,
`robots.txt`, and `sitemap.xml` returned 200; the live sitemap contains 260
URLs. The homepage response still lacks the required security headers.

## External blockers and exclusions

- GitHub Pages does not process `public/_headers`. A migration/staging/rollback
  checklist is in `docs/production-hosting-migration-plan.md`; no hosting or
  Namecheap DNS changes were made.
- The newsletter POST handler is absent from the static export. No production
  POST was attempted.
- CodeQL is configured but not run locally. GitHub branch rules, protected
  environments, secret scanning/push protection settings, provider secrets,
  deployment credentials, backups, and monitoring require administrator
  verification.
- The external application, its authentication/wallet/contracts/backend,
  market-data provider, and blockchain/RPC state were not independently
  assessed.
- No destructive or active production testing was performed. This audit is
  not a formal ASVS certification or a claim that the site is
  vulnerability-free.

## Readiness

**Repository: ready for reviewed staging. Production security acceptance:
conditional.** The production header gap and newsletter endpoint limitation
remain open until external hosting/provider decisions and live verification
are complete.
