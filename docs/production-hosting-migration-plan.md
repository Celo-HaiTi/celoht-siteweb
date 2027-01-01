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

## Recommendation for retaining GitHub Pages and Namecheap DNS

The repository can continue building the static export with GitHub Actions
and publishing it to GitHub Pages. A CDN/reverse proxy must sit in front of
the Pages origin to add visitor-facing response headers; adding a
`public/_headers` file does not configure GitHub Pages.

Cloudflare is a technically compatible candidate: its proxy can serve HTTP
traffic and its [Response Header Transform Rules][cf-headers] can set or
remove response headers. To keep Namecheap as the authoritative DNS provider,
Cloudflare's [CNAME (partial) setup][cf-partial] supports proxying individual
hostnames while retaining the existing DNS provider, but Cloudflare currently
limits this setup to Business or Enterprise plans. The apex hostname also
requires CNAME flattening at the authoritative DNS provider or a separately
approved apex-to-`www` redirect design. Namecheap support for the required
flattening on this domain and plan has not been verified; do not assume it.

If partial setup is unavailable or unsuitable, Cloudflare's [full
setup][cf-full] is another candidate: the registrar can remain Namecheap, but
authoritative DNS management moves to Cloudflare and requires an approved
nameserver cutover. Neither option is authorized or configured by this
recommendation. Do not add proxy records, change nameservers, or apply
production header rules before the owner approves a provider account, plan,
apex-DNS design, staging hostname, cost, and rollback owner.

For an approved staging deployment, retain the current Pages build/deploy
workflow and origin first, enable proxying only for web hostnames, and use
Cloudflare's **Full (strict)** TLS mode after verifying the Pages origin
certificate and hostname. Add response headers at the edge. Validate a
Content-Security-Policy in report-only mode before enforcement; exercise
wallet links, market-data requests, inline scripts/styles, PWA behavior, and
localized routes. Enable HSTS only on HTTPS, and do not add
`includeSubDomains` or preload until every affected subdomain is verified.
Test both the public custom domain and the direct GitHub Pages hostname for
redirects or other paths that could bypass the edge. Verify all headers from
actual staging and production HTTP responses; source files or dashboard
configuration alone are not proof of enforcement.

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

[cf-headers]: https://developers.cloudflare.com/rules/transform/response-header-modification/
[cf-partial]: https://developers.cloudflare.com/dns/zone-setups/partial-setup/
[cf-full]: https://developers.cloudflare.com/dns/zone-setups/full-setup/
