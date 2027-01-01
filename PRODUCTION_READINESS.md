# CeloHT Website Production Readiness

- **Assessment date:** 2027-01-01
- **Repository:** `Celo-HaiTi/celoht-siteweb`
- **Status:** Ready for reviewed staging; production security acceptance
  remains conditional on external hosting and GitHub settings.

## Verification matrix

| Area                             | Status                            | Evidence                                                                                                                       |
| -------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Production build                 | Pass                              | `npm run build`; 505 generated route variants.                                                                                 |
| TypeScript                       | Pass                              | `npm run typecheck`.                                                                                                           |
| Lint and formatting              | Pass                              | `npm run lint`; `npm run format:check`.                                                                                        |
| Unit/component tests             | Pass                              | 20 files, 60 tests.                                                                                                            |
| Browser regression               | Pass                              | 216 Playwright tests in Chromium, WebKit, and mobile Chromium against the static export.                                       |
| Dependency audit                 | Pass                              | `npm audit` reports 0 vulnerabilities.                                                                                         |
| Source/secret scans              | Pass with scope limits            | Semgrep: 0 findings; pinned Gitleaks CLI: no leaks in 264 commits; CI and standalone scans passed on `0d3e26e`.                |
| CI workflow syntax               | Pass                              | `actionlint` passes. All GitHub CI jobs passed on `0d3e26e`; Node 24 action upgrades in `82ff8ff` await GitHub verification.   |
| SEO/static export                | Pass                              | 52 localized routes, 260 official-domain sitemap URLs, canonicals/hreflang, robots, and 41,698 internal references validated.  |
| Lighthouse accessibility and SEO | Pass                              | All three local routes meet configured accessibility/SEO assertions.                                                           |
| Lighthouse performance           | Follow-up recommended             | Scores: home 74, about 99, security 79. Home/security are below the configured 90 warning target.                              |
| OWASP ZAP                        | Warnings remain                   | Passive local baseline: 141 URLs, 61 checks passed, 7 warnings, 0 new fail alerts; missing headers expected on static preview. |
| Production security headers      | Blocked                           | Live HTTPS responses lack CSP, HSTS, framing, nosniff, Referrer-Policy, and Permissions-Policy headers.                        |
| Newsletter API                   | Not available on current host     | Dynamic handler is not included in GitHub Pages static export; production GET returned 404.                                    |
| Authentication/database/wallet   | Not applicable in this repository | No authenticated/private data, database, wallet signing, or privileged user operations are implemented here.                   |

## Security remediation completed

- Restricted Pages deployment to successful CI from the trusted repository's
  `main` branch; scoped deployment permissions to the deploy job and pinned
  Actions to SHAs. Workflow syntax passes locally, but provider-side branch
  and environment rules still need verification.
- Hardened the newsletter source route with bounded JSON input, strict
  validation, HTTPS-only configured upstream, redirect rejection, timeout,
  generic error responses, no-store headers, and a bounded process-local
  rate limiter. Five dedicated tests pass. This route is not deployed by the
  current static host.
- Escaped script-breaking characters in JSON-LD data before inserting it into
  structured-data script elements; a regression test covers the serialization.
- Upgraded vulnerable dependencies; current `npm audit` reports 0
  vulnerabilities.
- Added CodeQL, Gitleaks, dependency-review, Dependabot, Lighthouse, and
  Playwright workflow coverage. Workflow presence does not prove GitHub runs
  or provider settings are enabled.
- Added and validated localized SEO output and an explicit, placeholder-only
  `.env.example`.

## Production blockers and manual actions

1. **Response headers:** GitHub Pages does not process `public/_headers`, and
   static export cannot set HTTP headers. Approve a header-capable CDN/host,
   complete staging checks, and verify actual HTTPS responses before cutover.
   See `docs/production-hosting-migration-plan.md`.
2. **Newsletter:** Per the site owner's decision, keep the newsletter
   unavailable. Do not enable a form or API until an approved server-side
   host/API, server-only credentials, and edge/provider rate limiting are
   available. Do not place secrets in `NEXT_PUBLIC_*`.
3. **GitHub protections:** An administrator must verify `main` branch
   protection, required checks, the `github-pages` environment, approval
   requirements, native secret scanning, and push protection.
4. **External systems:** Authentication, wallets, contracts, backend,
   provider settings, DNS, backups, and operational monitoring outside this
   repository remain unverified.
5. **Performance:** Investigate the Lighthouse performance warnings without
   weakening accessibility or security gates.

## Deployment and rollback

Commit `c78f6d2` was deployed automatically after its original CI workflow
passed. After integrating the license-free Gitleaks and CodeQL jobs and
fixing explicit Testing Library cleanup, commit `0d3e26e` passed all GitHub
CI jobs and deployed through the gated Pages workflow. Live checks returned
200 for the homepage, robots, and sitemap (260 URLs), but production security
headers are still absent. GitHub listed no workflow run for Node 24-compatible
action updates in `82ff8ff`; a manual CI dispatch was rejected with HTTP 403
by the available integration permissions, so those changes await GitHub
verification. No Namecheap records or provider settings were manually
changed. For an approved hosting cutover, record current DNS/hosting
configuration first; if validation fails, restore the exact pre-cutover
records and configuration and verify the prior HTTPS site. Detailed staging
and rollback steps are in `docs/production-hosting-migration-plan.md` and
`docs/deployment.md`.

## Scope limitations

This report concerns the public website repository and its local static
export. It is not a formal ASVS certification, full penetration test, or
ecosystem-wide readiness statement. Production headers and provider settings
cannot be validated or changed without an approved external configuration.
