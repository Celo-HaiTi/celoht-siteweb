# Deployment

## Current production architecture

The site is a Next.js static export (`output: "export"`) published to GitHub
Pages by `.github/workflows/deploy-pages.yml`. The workflow deploys only after
the `CI` workflow completes successfully for a trusted `main` push or a
successful `main` workflow dispatch. The artifact is built for the root domain
`https://celoht.com/`, not the `/celoht-siteweb/` project path. The repository
root `CNAME` contains the configured custom domain.

Set **Settings > Pages > Build and deployment > GitHub Actions**. Protect the
`main` branch and the `github-pages` environment in repository settings so
production deployment is limited to reviewed `main` changes. Those protections
are GitHub-hosted settings and cannot be established by this workflow file.

## Static-host limitations

GitHub Pages serves static files only. It does not apply the `public/_headers`
file, and Next.js static export cannot add response headers or run dynamic
server routes. A passive check on 2027-01-01 found that production HTTPS
responses lacked the intended CSP and other security headers. Do not treat
`public/_headers` as active production protection.

The source includes a dynamic `POST /api/newsletter` route, but it is not
included in the static `out/` export. A read-only production GET check returned
404; no newsletter POST or user data was sent. The form therefore needs an
approved server-side API endpoint before it can work in the current deployment.
Do not put newsletter credentials in `NEXT_PUBLIC_*` variables.

## Security-header and hosting migration

The checked-in `public/_headers` policy is intended for static hosts that honor
that convention. The current GitHub Pages production host does not. A
header-capable CDN/host is required to enforce CSP, frame protection, HSTS,
nosniff, Referrer-Policy, and Permissions-Policy. The existing policy includes
inline-script allowances and must be reviewed against generated pages before it
is treated as a strict CSP.

See [the production hosting migration plan](production-hosting-migration-plan.md)
for the technical justification, staging gates, Namecheap DNS cutover
requirements, and rollback. No host or DNS changes are authorized by this
documentation.

## Build and local preview

```bash
npm ci
npm run build
npx --yes serve@14.2.6 out -l 3000
```

The build validates official brand assets, localized routes, the generated
sitemap/robots files, canonical and hreflang output, and local exported links.
Open `http://localhost:3000/` to preview the static export.

## Environment variables

- `NEXT_PUBLIC_SITE_URL` is public and controls canonical URL generation.
- `NEXT_PUBLIC_USE_PROJECT_BASE_PATH` is a compatibility option for project
  path builds; production uses the root-domain build.
- `NEXT_PUBLIC_DAPP_URL` is public and defaults to `https://app.celoht.com`.
- `NEWSLETTER_API_URL` and `NEWSLETTER_API_KEY` are server-only variables for a
  compatible dynamic host. The current GitHub Pages deployment cannot consume
  them because it does not run the newsletter route.

Never place private credentials in `NEXT_PUBLIC_*` variables or commit them.

## CI and deployment checks

- `ci.yml` runs dependency auditing, lint, TypeScript, formatting, unit tests,
  build/export validation, Lighthouse/accessibility checks, and Playwright
  browser tests.
- `codeql.yml` runs CodeQL on `main` and on a schedule.
- `secret-scanning.yml` runs Gitleaks on pushes, pull requests, and weekly.
- `dependency-review.yml` blocks pull requests introducing high/critical
  dependency advisories.
- Dependabot updates npm and GitHub Actions dependencies weekly.
- `deploy-pages.yml` accepts only a successful CI run from this repository's
  `main`; deployment permissions are limited to its deploy job.

Repository rulesets, environment reviewers, native GitHub secret scanning and
push protection, and production DNS/host configuration still require
administrator verification.

## Rollback

1. Stop further merges to `main` and identify the last known-good commit.
2. Revert the faulty change in a reviewed pull request; do not force-push or
   rewrite the deployment history.
3. Wait for all CI checks to pass. The Pages workflow deploys only the
   successful `main` CI artifact.
4. Verify representative routes, sitemap/robots, and response headers after
   deployment.
5. If a future host/DNS cutover is approved, restore the exact DNS records
   recorded before cutover and wait for the documented TTL. Do not guess or
   hard-code provider addresses.
