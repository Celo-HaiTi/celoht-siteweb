# Testing Strategy

## Unit Tests (Vitest)

```bash
npm run test
```

Covers pure logic and small component rendering, including route navigation,
SEO metadata/JSON-LD serialization, and newsletter request validation/error
handling. The CI workflow is configured to run these tests on pull requests;
see `.github/workflows/ci.yml`.

## End-to-End Tests (Playwright)

```bash
npx playwright install --with-deps chromium webkit
npm run test:e2e
```

Specs live in `e2e/`:

- `navigation.spec.ts` - homepage loads, Launch dApp button is present
  and points to an absolute URL, primary nav works, 404 renders correctly
- `routes.spec.ts` - public route availability, report imagery, and homepage
  hero asset behavior
- `search.spec.ts` - search dialog opens and navigates to a result

The CI job builds and serves the static export before running the browser
checks. A local browser run validates the export only; it does not verify the
production hosting layer or dynamic API routes.

## Lighthouse

Run Lighthouse and the configured accessibility/SEO assertions with:

```bash
npm run build
npm run lighthouse
```

`lighthouserc.json` serves the generated static export locally, checks the
homepage and representative routes, and writes results to
`lighthouse-reports/`. CI uploads that directory as a private workflow
artifact. Scores vary by runner and are not a substitute for production
response-header checks.

## Static export and link validation

`npm run build` runs the repository validators against `out/`. They verify the
generated robots and sitemap files, official HTTPS URLs, page canonicals,
hreflang alternates, and local references to exported pages and assets.

## OWASP ZAP baseline

Use ZAP only against a local build or a dedicated staging target that Celo-HaiTi
owns and has approved. Do not run active or destructive scans against
production. With the local preview running on port 3000 and Docker available:

```bash
docker run --rm -t --network host \
  -v "$PWD:/zap/wrk/:rw" \
  ghcr.io/zaproxy/zaproxy:stable \
  zap-baseline.py -t http://127.0.0.1:3000 -r zap-baseline.html
```

Review the report manually; a baseline scan is not proof that the site is
vulnerability-free. The current GitHub Pages host does not apply the
repository's header file, so a local static-server scan is expected to flag
missing response headers until an authorized header-capable host is configured.

## What "fully verified" means in this repository, honestly

| Check                                                                                 | Verification boundary                                                                                                |
| ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Dependency audit, lint, typecheck, formatting, unit tests, build, E2E, and Lighthouse | Run locally and by the configured CI workflow; a local pass does not substitute for a successful GitHub Actions run. |
| Static export SEO and internal references                                             | Validated from generated `out/` output during the build.                                                             |
| Production response headers                                                           | Must be checked against actual production HTTPS responses after an authorized header-capable host/CDN is configured. |
| OWASP ZAP baseline                                                                    | Run only against a local build or approved staging target; review warnings manually.                                 |
