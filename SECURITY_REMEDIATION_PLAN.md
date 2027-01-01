# CeloHT Website — Prioritized Security Remediation

**Assessment date:** 2027-01-01
**Scope:** `Celo-HaiTi/celoht-siteweb` and read-only checks of
`https://celoht.com/`.
**Detailed evidence:** `SECURITY_AUDIT_REPORT.md`.

## Prioritized findings

| Priority                  | Finding                                                                                                                                                                | Status and evidence                                                                                                                                                                                                                                                                   |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1 / High                 | Privileged Pages deployment did not sufficiently constrain triggering CI runs.                                                                                         | **Fixed in source.** Successful CI, trusted repository, allowed event, and `main` head checks are required; deploy permissions are job-scoped and Actions are SHA-pinned. `actionlint` passes. GitHub-side execution and settings remain unverified.                                  |
| P1 / High dependency risk | Initial `npm audit` reported 21 advisories, including critical/high advisories.                                                                                        | **Fixed and retested.** Updated compatible dependencies; current full `npm audit` reports 0 vulnerabilities.                                                                                                                                                                          |
| P1 / Low                  | Production HTTPS responses lack the intended browser security headers because GitHub Pages ignores `public/_headers`.                                                  | **Open; external change required.** Read-only checks confirm HTTPS 200 and HTTP-to-HTTPS redirect, but CSP, HSTS, frame protection, nosniff, Referrer-Policy, and Permissions-Policy remain absent. No hosting/DNS change was made.                                                   |
| P2 / Low                  | Newsletter handler is not available on GitHub Pages because static export does not serve dynamic POST handlers; its component is not currently used by rendered pages. | **Open; provider decision required before enabling it.** Production GET returned 404; no POST or user data was sent. The source handler was hardened and five focused tests pass, but production availability and edge rate limiting need a separately approved server-side endpoint. |
| P2 / Low                  | JSON-LD strings were serialized into raw script elements without escaping script terminators.                                                                          | **Fixed and regression-tested.** A shared serializer escapes script-breaking characters; JSON-LD values are currently repository-controlled.                                                                                                                                          |
| P2 / Medium               | Existing newsletter route accepted unbounded/weakly validated input and exposed upstream error details.                                                                | **Fixed in source and unit-tested.** JSON/body size, fields, HTTPS endpoint, redirect behavior, timeout, generic errors, no-store headers, and bounded process-local rate limiting are covered by focused tests.                                                                      |

## Verification results

- Lint, typecheck, format check, and full production build passed.
- Vitest: 20 files, 60 tests passed.
- Playwright: 216 browser tests passed against the generated local export.
- Static-export checks passed: 505 route variants, 52 localized routes, 260
  official-domain sitemap URLs, canonicals/hreflang, robots, and 41,698
  internal references.
- Lighthouse local export: performance/accessibility/best-practices/SEO
  scores were `/` 69/97/100/100, `/about/` 89/100/100/100, and `/security/`
  97/100/100/100. Configured accessibility/SEO assertions passed; two
  performance warnings remain.
- Gitleaks found no leaks in 263 commits or scanned current source/workflow/
  documentation/configuration files. Semgrep `p/security-audit` reported 0
  findings in 126 source targets.
- `actionlint` completed without workflow errors.
- ZAP passive baseline on the local export covered 141 URLs: 61 checks
  passed, 7 warnings, 0 new fail alerts. Warnings include absent response
  headers on the static preview and cacheable public static content.
- Production `robots.txt` and `sitemap.xml` returned 200; the live sitemap
  contained 260 `<loc>` entries. The production homepage still lacks the
  listed security headers.

## Required actions before production security acceptance

1. Approve a header-capable production CDN/host, complete the staging gates,
   and verify actual HTTPS headers. Do not modify Namecheap DNS without
   explicit authorization. See `docs/production-hosting-migration-plan.md`.
2. Decide whether the newsletter feature is required; if so, approve a
   server-side host/API and configure provider/edge rate limiting and
   server-only credentials.
3. Verify GitHub branch protection, required checks, the `github-pages`
   environment, reviewer requirements, native secret scanning, and push
   protection with a repository administrator.
4. Run and review all configured workflows on GitHub; CodeQL is configured
   but was not executed locally.
5. Review Lighthouse performance warnings and re-run the checks after
   changes.

No production deployment, DNS change, provider secret configuration, or
destructive test was performed. This repository assessment is not a formal
OWASP ASVS certification or a claim that the site is vulnerability-free.
