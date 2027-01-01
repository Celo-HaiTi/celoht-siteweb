# CeloHT Website Security Audit Report

- **Assessment date:** 2027-01-01
- **Repository:** `Celo-HaiTi/celoht-siteweb`
- **Production target:** `https://celoht.com/`
- **Assessment status:** Limited targeted assessment; not a full ASVS
  certification

## 1. Executive Assessment

The initial source review found one low-severity deployment security
misconfiguration: the production site is served by GitHub Pages, which does
not apply the repository's `public/_headers` file. A passive check of the
production site confirmed that expected browser security response headers are
absent on the homepage and a representative page. HTTPS requests succeed, and
plain HTTP redirects to HTTPS.

This issue cannot be fully remediated in the repository alone. It requires
configuration at a header-capable production CDN/reverse proxy or a hosting
change. No production infrastructure was changed. The report therefore does
not mark the finding fixed.

This was not a comprehensive application penetration test or an ASVS
certification. The source review was followed up only for the reported
deployment-header finding. No authentication, backend, database, wallet, or
privileged operation was assessed as an implemented feature. Remaining checks
are explicitly listed below.

## 2. Architecture and Attack Surface

Based on the repository documentation and deployment configuration:

- The site is a Next.js App Router static export, deployed using GitHub Pages.
- Public HTML and assets are generated into `out/`; no application server or
  database is described in this repository.
- Browser-side features include navigation/search, theme behavior, a service
  worker, and public market-data requests to CoinGecko.
- The site links to the separately operated CeloHT dApp. That dApp, its
  authentication, wallets, contracts, backend, and infrastructure are outside
  this repository's verified scope.
- `public/_headers` contains intended security headers, but GitHub Pages does
  not apply that file. Next.js static export does not provide response headers
  for the hosting layer.

Trust boundaries include the static hosting/CDN, browser-executed application
code, third-party market-data service, and the external dApp. This review did
not independently assess those external services.

## 3. Confirmed Finding

### F-001 — Production security response headers are not enforced

- **Severity:** Low
- **Confidence:** 9/10
- **Status:** Not fixed; external hosting/CDN action required
- **Affected endpoints:** `https://celoht.com/` and
  `https://celoht.com/security/`
- **Affected files:** `.github/workflows/deploy-pages.yml`,
  `public/_headers`, `docs/deployment.md`, `SECURITY.md`, and
  `ARCHITECTURE.md`

**Evidence:** The workflow publishes the static `out/` artifact through
`actions/deploy-pages`. The checked-in `_headers` file is not interpreted by
GitHub Pages. A non-invasive HEAD request to both production endpoints on
2027-01-01 returned `Server: GitHub.com` and did not include
`Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`,
`Referrer-Policy`, `Permissions-Policy`, or `Strict-Transport-Security`.
The HTTP homepage returned a permanent redirect to HTTPS; HTTPS returned
status 200.

**Impact:** The browser does not receive the intended CSP and framing
protections from the production response. This increases exposure to
clickjacking and removes a defense-in-depth layer against some content
injection cases. Impact is limited by the website's public, static scope and
the absence of a reviewed authenticated/private-data flow; this is not a claim
that such attacks are impossible.

**Remediation performed:** Corrected `SECURITY.md` and `ARCHITECTURE.md` so
they no longer imply that the current GitHub Pages deployment enforces headers.
The existing `public/_headers` policy remains available for compatible
providers.

**Retest result:** The production endpoints still lacked these response
headers at the time of the check. The vulnerability is therefore not fixed.
No production configuration was changed.

## 4. Assessment References

The finding maps to security configuration and HTTP response-header controls
in OWASP ASVS 5.0.0 and the OWASP Top 10 security-misconfiguration category.
This mapping is a triage reference, not a complete requirement-by-requirement
ASVS assessment.

## 5. Dependency and Secret Scanning

- **Dependency audit (`npm audit`):** Not run in this assessment. No result is
  claimed.
- **Static application security analysis:** No new scan was run as part of this
  targeted follow-up. No result is claimed.
- **Repository/Git-history secret scan:** Not run. No claim is made that all
  source files, history, branches, build output, or GitHub secrets are clean.
- **Production secret rotation/configuration:** Not assessed; this requires
  authorized access to provider settings.
- Existing CI/security tooling claims in repository documentation were not
  independently verified.

## 6. Security Headers and Infrastructure

| Control                  | Production observation                                        | Status                                      |
| ------------------------ | ------------------------------------------------------------- | ------------------------------------------- |
| HTTPS                    | HTTPS homepage returned 200                                   | Observed                                    |
| HTTP redirect            | HTTP homepage redirected to HTTPS                             | Observed                                    |
| HSTS                     | Header absent from checked HTTPS responses                    | Not enforced by observed response           |
| CSP                      | Header absent from checked HTTPS responses                    | Not enforced by observed response           |
| Frame protection         | `X-Frame-Options` absent; CSP `frame-ancestors` header absent | Not enforced by observed response           |
| `X-Content-Type-Options` | Header absent                                                 | Not enforced by observed response           |
| `Referrer-Policy`        | Header absent                                                 | Not enforced by observed response           |
| `Permissions-Policy`     | Header absent                                                 | Not enforced by observed response           |
| Caching                  | Responses included `Cache-Control: max-age=600`               | Observed; cache-safety review not performed |

The requests were read-only HEAD requests and did not exercise application
functionality or attempt exploitation.

## 7. Remaining Risks and Unresolved Issues

- F-001 remains unresolved until the production hosting layer emits and
  verifies the intended headers.
- No broad source review, dynamic penetration test, E2E test, or abuse/rate
  testing was performed for this follow-up.
- Authentication, authorization, IDOR, CSRF, session handling, uploads,
  backend/API, database, and wallet controls were not tested; the repository
  documentation indicates those functions belong outside this static-site
  repository.
- External dApp, RPC, market-data provider, DNS, GitHub account settings,
  deployment credentials, backup/recovery, and operational monitoring were
  not assessed.
- Dependency vulnerabilities and secrets in current files, full Git history,
  branches, artifacts, and provider configuration remain unverified.

## 8. Required Manual Actions

1. Configure a header-capable CDN/reverse proxy for `celoht.com`, or migrate
   production hosting to a provider that applies the existing `public/_headers`
   policy. Do not rely on GitHub Pages to consume that file.
2. Confirm that the policy matches legitimate site integrations, then deploy
   it through the authorized production process.
3. Verify the resulting HTTPS responses for `/`, representative routes, and
   static assets. Confirm CSP, `frame-ancestors 'none'`, HSTS, nosniff,
   Referrer-Policy, and Permissions-Policy are present and correct.
4. Enable/verify GitHub secret scanning and push protection, Dependabot
   alerts, and security scanning in the repository's authorized GitHub
   settings. This report did not inspect those settings.

## 9. Ongoing Security Practices

- Recheck production response headers after deployment and hosting changes.
- Run dependency, code, and secret scanning in CI and review results rather
  than treating workflow presence as proof of a clean scan.
- Keep third-party script/origin changes explicit in the CSP.
- Reassess this report when server-side, authentication, wallet, database, or
  other privileged features are introduced; this static-site assessment does
  not cover those trust boundaries.

## 10. Verification Summary

| Check                                             | Result                                                     |
| ------------------------------------------------- | ---------------------------------------------------------- |
| Production HTTP-to-HTTPS redirect                 | Verified by read-only HEAD request                         |
| Production security response headers              | Missing on homepage and `/security/`; finding remains open |
| Local build, lint, typecheck, unit, and E2E tests | Not run for this documentation-only follow-up              |
| `npm audit` / SAST / secret scanning              | Not run                                                    |
| Active penetration testing                        | Not performed                                              |
