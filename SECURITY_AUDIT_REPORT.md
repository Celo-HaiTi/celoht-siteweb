# CeloHT Website Security Audit and Remediation Report

- **Assessment date:** 2027-01-01
- **Repository:** `Celo-HaiTi/celoht-siteweb`
- **Production target:** `https://celoht.com/`
- **Standard:** OWASP ASVS 5.0.0, applicable requirements considered; this is
  not a formal ASVS certification.
- **Status:** Repository remediations verified locally; production security
  acceptance remains blocked by hosting-layer response headers and the
  unavailable static-host newsletter endpoint.

## 1. Executive Assessment

The site is a public Next.js static export published through GitHub Pages. No
authentication, private user records, database, wallet signing, or
administrative operation is implemented in this repository. The highest-risk
repository issue found was an insufficiently constrained privileged Pages
deployment workflow; the workflow now accepts only successful CI runs from
this repository's `main` branch and scopes deployment permissions to its
deploy job. The newsletter handler was also hardened against malformed and
oversized input, provider error disclosure, unbounded in-memory rate-limit
state, cleartext provider URLs, redirects, and slow upstream requests.
JSON-LD serialization now escapes script-breaking characters before writing
structured data into script elements.

No critical or high dependency advisories remain in the current lockfile.
Gitleaks found no exposed secrets in the scanned Git history or current source
and configuration paths; Semgrep's security audit rules returned no findings.
These results do not cover GitHub account settings, secrets configured in
provider dashboards, external applications, or unscanned build/deployment
systems.

The live site still does not return the requested browser security headers.
GitHub Pages does not process `public/_headers`, and static export cannot
enforce response headers. A header-capable CDN or host, staging validation,
and an authorized DNS/hosting decision are required. No hosting, DNS, secret,
or production deployment changes were made.

## 2. Architecture and Attack Surface

- **Application:** Next.js App Router, TypeScript/React, static export.
- **Production hosting:** GitHub Pages with the `celoht.com` custom domain.
- **Public surface:** localized static HTML routes, assets, search/navigation,
  service worker, `robots.txt`, and `sitemap.xml`.
- **Browser integrations:** public market-data requests to CoinGecko and links
  to the separately operated CeloHT application.
- **Newsletter:** a dynamic Next.js `POST /api/newsletter` handler exists in
  source, but static export does not publish or execute it. The live endpoint
  returned 404 on a read-only GET check. No newsletter POST or user data was
  sent.
- **Trust boundaries:** GitHub Pages/CDN, browser-executed site code, public
  market-data provider, the server-side newsletter provider if one is
  configured, and the external application.

The repository has no application authentication/session flow, database,
upload handler, blockchain signing logic, or privileged user operation to
assess for IDOR or privilege escalation. Those controls in the external
application and infrastructure were not assessed.

## 3. Findings

### F-001 — Privileged deployment accepted insufficiently trusted workflow runs

- **Severity:** High
- **Status:** Fixed in the repository workflow and exercised in a successful
  GitHub Pages deployment; repository environment/ruleset enforcement remains
  unverified.
- **Evidence:** The initial workflow could run with deployment authority based
  on workflow-run/manual-dispatch inputs without adequately requiring a
  successful trusted `main` CI run.
- **Remediation:** `.github/workflows/deploy-pages.yml` now checks the CI
  conclusion, allowed triggering event, repository identity, and `main` head
  branch; `pages:write` and `id-token:write` are scoped to the deploy job.
  Referenced Actions are pinned to commit SHAs.
- **Retest:** `actionlint` completed without workflow errors. The gated
  deployment succeeded in GitHub Actions run `53083908460` after the trusted
  CI run `53083601207`. Repository environment/ruleset inspection remains
  necessary before relying on provider-side protections.

### F-002 — Newsletter handler accepted unbounded/weakly validated input and

could disclose upstream error details

- **Severity:** Medium
- **Status:** Fixed in source; production endpoint is not active on GitHub
  Pages.
- **Evidence:** The prior handler parsed unbounded JSON, coerced consent,
  forwarded an unrestricted source value, exposed upstream error/message text
  and caught exception messages to clients, and accumulated rate-limit entries
  without a size cap.
- **Remediation:** The handler now accepts JSON only, bounds the request body
  to 2 KiB, validates email length/format, requires `consent: true`, accepts
  only the supported `footer` source, uses a bounded per-process rate-limit
  map keyed by a hash of the email, requires an HTTPS provider URL, rejects
  redirects, times out upstream requests, returns generic provider errors,
  and marks responses `Cache-Control: no-store`.
- **Retest:** Five focused route tests pass, including malformed/oversized
  payloads, validation, provider URL restrictions, upstream error
  non-disclosure, no-store behavior, and repeated-subscription throttling.
  The complete Vitest suite passes. The live API cannot be penetration-tested
  on the current static host.
- **Residual limitation:** The in-memory throttle is per-process and is not a
  substitute for provider/edge rate limiting in a distributed deployment.

### F-003 — Production security response headers are not enforced

- **Severity:** Low
- **Status:** Not fixed; requires an authorized hosting/CDN change.
- **Affected endpoints:** `https://celoht.com/` and other GitHub Pages routes.
- **Evidence:** Read-only production checks returned HTTP 301 from HTTP to
  HTTPS and HTTP 200 from HTTPS, but the homepage response lacked
  `Content-Security-Policy`, `Strict-Transport-Security`,
  `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and
  framing protection. GitHub Pages does not apply `public/_headers`.
- **Impact:** The production browser receives no configured CSP, framing
  protection, or listed response-header defenses. This is a defense-in-depth
  gap for a public static site, not evidence of a demonstrated exploit.
- **Remediation status:** The limitation is documented; a staged migration
  plan exists at `docs/production-hosting-migration-plan.md`. No provider,
  DNS, or production change was made.
- **Retest:** Production headers were checked again with read-only HEAD
  requests and remain absent. The local ZAP baseline independently reported
  missing anti-clickjacking, CSP, nosniff, and Permissions Policy headers.

### F-004 — Newsletter handler is not part of the current static deployment

- **Severity:** Low (latent functionality; not an exploitable security
  vulnerability identified)
- **Status:** Unresolved external deployment limitation.
- **Evidence:** The build lists `/api/newsletter` as dynamic and does not export
  it; a read-only production GET returned 404. Static GitHub Pages cannot run
  the `POST` handler, and the `NewsletterForm` component is not currently
  referenced by rendered pages.
- **Action:** Per the site owner's decision, keep newsletter unavailable; do
  not enable or present it as a production function. If that decision changes,
  approve a server-capable endpoint, keep credentials server-side, and
  configure edge/provider rate limiting and staging tests.

### F-005 — JSON-LD used raw JSON serialization in script elements

- **Severity:** Low
- **Status:** Fixed in source and regression-tested.
- **Evidence:** Structured data was inserted into raw `<script>` elements with
  `dangerouslySetInnerHTML` and plain `JSON.stringify`, which does not escape
  a `</script>` sequence in string values. The current JSON-LD values are
  repository-controlled, so no externally controllable production payload
  was demonstrated; the sink could become exploitable if untrusted content
  were added to those values.
- **Remediation:** `serializeJsonLd` escapes `<`, `>`, `&`, U+2028, and U+2029
  and is used by every JSON-LD script element.
- **Retest:** A focused test confirms a script-breaking string serializes
  without raw angle brackets and round-trips to its original data. The full
  build and test suite passed after this change: 20 test files and 60 tests.

## 4. Dependency, Source, and Secret Scanning

| Check                                  | Result                                                                                               |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `npm audit`                            | 0 vulnerabilities reported                                                                           |
| Gitleaks Git history                   | No leaks found; local 264-commit scan and corrected GitHub CI scan passed, output redacted           |
| Gitleaks current files                 | No leaks found in application source, workflows, docs, scripts, or `.env.example`; output redacted   |
| `.env.example`                         | Contains only public URL placeholders; no secret values                                              |
| Semgrep `p/security-audit`             | 0 findings; 126 source targets scanned                                                               |
| `actionlint`                           | Completed without workflow errors                                                                    |
| CodeQL                                 | CodeQL v4 passed in GitHub CI run `53083601207`; scheduled and pull-request workflows are configured |
| GitHub secret scanning/push protection | Repository Gitleaks workflows passed; native GitHub settings remain administrator verification       |

Dependency fixes updated Next.js and compatible test/tool packages, and
`npm audit` now reports zero known advisories. This is time-bound scanner
evidence, not a guarantee against undisclosed or future advisories.

## 5. Security Headers and Production Observations

| Control                  | Production observation                                 | Status                               |
| ------------------------ | ------------------------------------------------------ | ------------------------------------ |
| HTTPS                    | HTTPS homepage returned 200                            | Observed                             |
| HTTP-to-HTTPS            | HTTP homepage returned 301 to HTTPS                    | Observed                             |
| HSTS                     | Not present in HTTPS response                          | Unresolved                           |
| CSP                      | Not present in HTTPS response                          | Unresolved                           |
| Frame protection         | No `X-Frame-Options` or CSP `frame-ancestors` response | Unresolved                           |
| `X-Content-Type-Options` | Not present in HTTPS response                          | Unresolved                           |
| `Referrer-Policy`        | Not present in HTTPS response                          | Unresolved                           |
| `Permissions-Policy`     | Not present in HTTPS response                          | Unresolved                           |
| Static caching           | Public responses include `Cache-Control: max-age=600`  | Observed; static public content only |

The checked-in static-host header policy includes inline script/style
allowances; it has not been demonstrated to be strict or compatible with a
production header layer. It must be tested against real pages and integrations
before enforcement.

GitHub Pages also emitted `Access-Control-Allow-Origin: *` on public static
responses. No credentialed API or private cross-origin resource was identified
in this repository; do not use this origin for an authenticated API without a
separately reviewed explicit CORS policy.

## 6. Local Security Testing

### OWASP ZAP baseline

- **Target:** Local generated export at `http://127.0.0.1:3000/` only.
- **Coverage:** 141 URLs; passive baseline (no destructive or active attack).
- **Result:** 61 checks passed, 7 warnings, 0 new fail alerts; process exit
  status 2 because warnings were present.
- **Warnings:** Missing anti-clickjacking, nosniff, CSP, Permissions Policy,
  and Cross-Origin-Embedder-Policy headers; cacheable public static/404
  responses; and one suspicious SVG comment.
- **Triage:** Header warnings match the known static-server/production
  limitation. Public static pages and sitemap/robots data are intentionally
  cacheable and contain no authenticated/private user content. The SVG
  comment is an attribution notice, not executable content. COEP is an
  additional isolation header, not an acceptance control for this site.
- **Limitations:** ZAP baseline does not prove absence of vulnerabilities and
  could not exercise the dynamic newsletter route or external application.

### Other tests

- Production checks were read-only. No production POST, account, private data,
  wallet, transaction, DNS, or infrastructure operation was attempted.
- No authenticated testing was applicable to this public static site.
- No denial-of-service or destructive testing was performed.

## 7. SEO, Accessibility, and Regression Verification

- `npm run build` passed and generated 505 route variants.
- Build validators passed for 52 localized routes, official logo assets, 260
  official-domain sitemap URLs, canonical/hreflang metadata, `robots.txt`, and
  41,698 internal exported-page/asset references.
- Production `robots.txt` and `sitemap.xml` returned HTTP 200; the live sitemap
  contained 260 `<loc>` entries and used the official HTTPS sitemap URL.
- `npm run test`: 20 files, 60 tests passed.
- Playwright: 216 tests passed against the generated static export in
  Chromium, WebKit, and mobile Chromium.
- Lighthouse local export scores:

| Route        | Performance | Accessibility | Best practices | SEO |
| ------------ | ----------: | ------------: | -------------: | --: |
| `/`          |          74 |            97 |             96 | 100 |
| `/about/`    |          99 |           100 |            100 | 100 |
| `/security/` |          79 |           100 |            100 | 100 |

The configured performance threshold is a warning, not a failure; the
homepage and `/security/` are below 90 and merit optimization. Accessibility
assertions meet the configured 95-point minimum on all three routes.
Lighthouse was rerun against the final export in the Playwright browser
container. Scores are from a single local run and can vary by runner; these are
not production Lighthouse results.

## 8. CI, Deployment, and Infrastructure

The first GitHub run for `c78f6d2` passed CI (`53078865953`) and CodeQL
(`53078865987`). Its separate Gitleaks Action failed because the wrapper
requires an organization license secret; it did not report a leak. The
automatic Pages deployment completed (`53079144157`) before that separate
failure could be used as a gate.

The wrapper was replaced by the pinned open-source Gitleaks CLI; a local scan
found no leaks in 264 commits. Both Gitleaks and CodeQL were added to the CI
workflow, and the standalone history scan now uses the same license-free
container. On `9564e2f`, Gitleaks, CodeQL v4, build, E2E, Lighthouse, lint,
typecheck, format, and dependency-audit jobs passed (`53080045859`; standalone
Gitleaks `53080045858`). Vitest reported all 60 tests passing but also three
unhandled React `window is not defined` teardown errors in `Footer.test.tsx`.
Vitest had globals disabled and Testing Library cleanup was not registered;
explicit `afterEach(cleanup)` was added to `vitest.setup.ts`.

The final code revision `0d3e26e` passed every GitHub CI job, including all 60
Vitest tests, 216 Playwright tests, Gitleaks full-history scan, CodeQL v4,
Lighthouse, build, lint, typecheck, formatting, and dependency audit
(`53080725614`). The standalone Gitleaks scan passed (`53080725635`), then
GitHub Pages deployment succeeded (`53081098537`).

The Pages artifact and deployment actions were upgraded to pinned Node
24-compatible v5 releases after the preceding deploy warned that the older
artifact action depended on Node 20. `actionlint` passed, and commit
`76614e2` passed full GitHub CI (`53083601207`), full-history Gitleaks
(`53083601246`), and the gated Pages deployment (`53083908460`). The
deployment succeeded without the prior Node 20 deprecation annotation.

The existing Pages workflow automatically deployed `c78f6d2` after its CI
run (`53079144157`). Cancellation was denied by the available GitHub
permissions; this was not a manual deployment. After the latest deployment of
`76614e2`, read-only checks returned HTTP 301 for HTTP-to-HTTPS and HTTP 200
for the HTTPS homepage, `robots.txt`, and `sitemap.xml`; the required response
security headers are still absent. The updated deployment gate waits on
CI-integrated Gitleaks and CodeQL jobs. No DNS change, host migration, secret
rotation, or direct production configuration change was made.

Branch protection, required-check settings, environment approvals, repository
secrets, GitHub secret-scanning enablement, production deployment credentials,
backups, monitoring, and rollback access were not inspected.

## 9. Remaining Risks and Required Manual Actions

1. Approve a header-capable production CDN/host, then complete the staging
   gates and Namecheap cutover/rollback steps in
   `docs/production-hosting-migration-plan.md`. Verify actual HTTPS response
   headers before considering F-003 closed.
2. Keep the newsletter unavailable, per the site owner's decision. Revisit
   only if an approved server-capable API and its operational owner are
   provided.
3. In GitHub settings, verify `main` branch protection, required CI/security
   checks, protected `github-pages` environment, reviewer requirements,
   secret scanning, and push protection.
4. Review and act on the Lighthouse performance warnings without weakening
   accessibility or security checks.
5. Review future dependency, action, and secret-scan findings. A passing run
   verifies this revision, not the outcome of future changes.
6. Reassess external application, RPC, wallet, database, DNS, and hosting
   controls in their authoritative repositories and provider accounts; they
   are outside this report's verified scope.

## 10. Deployment and Rollback

Commit `c78f6d2` was automatically deployed after its original CI workflow
passed. The final code revision `0d3e26e` passed the Gitleaks/CodeQL-gated CI
and deployed successfully. The Node 24 Pages action update in `76614e2` also
passed full CI, Gitleaks, and gated deployment. Live checks returned HTTP 301
for HTTP-to-HTTPS and HTTP 200 for the HTTPS homepage, robots, and sitemap
(260 URLs); production security headers remain absent. If an approved future
host/DNS cutover fails, restore the exact pre-cutover Namecheap records and
hosting configuration and verify the original HTTPS deployment. Detailed
gates and rollback steps are in `docs/production-hosting-migration-plan.md`
and `docs/deployment.md`.

## 11. Assessment Limitations

This is a repository-focused assessment with local static testing and
read-only production observations. It is not a complete penetration test, a
formal OWASP ASVS certification, a review of the external dApp or provider
accounts, or proof that the system is free of vulnerabilities.
