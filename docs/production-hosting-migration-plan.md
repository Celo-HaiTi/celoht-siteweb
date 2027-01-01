# Production Hosting and Response-Header Plan

## Purpose and current state

`celoht.com` is currently served from a Next.js static export published to
GitHub Pages. The static export preserves the site's current routes and assets,
but GitHub Pages does not apply the repository's `public/_headers` file or
Next.js response-header configuration. Read-only production checks on
2027-01-01 returned HTTP 200 for `/`, `/robots.txt`, and `/sitemap.xml`, but
the homepage response did not include CSP, HSTS, `X-Content-Type-Options`,
`Referrer-Policy`, or `Permissions-Policy`.

The repository also contains a dynamic newsletter `POST` route. Static export
does not publish or execute that route; the live `GET /api/newsletter` check
returned 404. A response-header layer alone will not make the newsletter API
available.

No host, CDN, DNS, or production configuration has been changed as part of
this plan.

## Technical options

Evaluate these options with the site owner before implementation:

1. **Keep GitHub Pages and add a header-capable reverse proxy/CDN.** This
   preserves the static deployment, but requires a supported origin/custom
   domain arrangement, a controlled DNS cutover, and verification that
   redirects, certificates, caching, and the GitHub Pages origin remain
   correct.
2. **Move the static site to a header-capable static host.** This can serve the
   existing `out/` artifact and its header configuration, but changes the
   deployment target and requires a staged domain/certificate migration.
3. **Use a server-capable host only if a working newsletter API is an approved
   requirement.** This changes the runtime and deployment architecture. It
   needs a separately reviewed server-side API design, abuse controls,
   credentials management, and data-retention policy; it is not implied by
   changing the static host.

Do not select a provider or change Namecheap records until the site owner
approves the target, operating model, cost, and rollback owner.

## Staging gates

Before any production cutover:

1. Record the current Namecheap DNS records, TTLs, authoritative nameservers,
   certificate arrangement, GitHub Pages custom-domain configuration, and
   known-good deployed commit. Store operational details in the authorized
   deployment system, not in the public repository.
2. Build and deploy the exact reviewed commit to a dedicated staging hostname.
   Keep production DNS and GitHub Pages unchanged.
3. Verify HTTPS and certificate renewal, redirects, every localized route,
   static assets, PWA behavior, `robots.txt`, `sitemap.xml`, canonical and
   hreflang output, and cache behavior.
4. Verify response headers from actual staging HTTP responses, including:
   `Content-Security-Policy` with an appropriate `frame-ancestors` directive,
   `Strict-Transport-Security` on HTTPS, `X-Content-Type-Options: nosniff`,
   `Referrer-Policy`, and a restrictive `Permissions-Policy`.
   Before enabling HSTS `includeSubDomains` or preload, verify that every
   affected subdomain is permanently HTTPS-capable.
5. Exercise the CSP against real pages and integrations before enforcing it.
   Do not treat a source configuration or static `_headers` file as evidence
   that the hosting layer emitted the policy.
6. Run CI, browser regression tests, Lighthouse/accessibility checks, and
   non-destructive ZAP baseline checks against staging. Confirm no sensitive
   content is cached or returned publicly.
7. If a newsletter API is separately approved, require an authenticated
   operational owner, server-only secrets, rate limiting, validation, safe
   errors, and its own staging tests before enabling the form.

## Namecheap cutover requirements

Only an authorized domain administrator may perform the cutover. Immediately
before it:

1. Confirm that the target provider's custom-domain and TLS setup is complete
   and that the staging gates have passed.
2. Confirm the exact DNS records and TTLs from the selected provider. Do not
   guess or copy generic IP addresses into Namecheap.
3. Preserve the pre-cutover record set and GitHub Pages domain settings for
   rollback. Agree on a maintenance window, monitoring owner, and decision
   criteria.
4. Change only the approved records in Namecheap, then verify DNS resolution
   from multiple resolvers, HTTPS, redirects, routes, assets, SEO endpoints,
   and response headers. Do not remove the prior origin until the rollback
   window expires.

## Rollback

If any cutover gate fails, restore the exact recorded pre-cutover DNS values
and TTLs in Namecheap, restore the prior hosting/custom-domain configuration,
and verify the original GitHub Pages site over HTTPS. Keep the prior deployment
available until DNS caches have converged. Recheck certificates, redirects,
routes, `robots.txt`, `sitemap.xml`, and headers after rollback. Do not
force-push or rewrite the source deployment history.

## Approval boundary

This document is a proposal and safety checklist, not authorization to migrate
hosting, change DNS, deploy to production, configure provider secrets, or
activate a newsletter backend.
