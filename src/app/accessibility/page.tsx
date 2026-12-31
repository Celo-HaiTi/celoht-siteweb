import { withPageSocialMetadata } from "@/lib/seo";
import { LocalizedLink } from "@/components/LocalizedLink";
import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { LocalizedText } from "@/components/LocalizedText";
import { CorePageLocalizationBoundary } from "@/lib/translations-core-pages";

export const metadata: Metadata = withPageSocialMetadata({
  title: "Accessibility Statement",
  description:
    "CeloHT's accessibility commitment and current status against WCAG 2.1 AA.",
  alternates: { canonical: "/accessibility" },
});

export default function AccessibilityPage() {
  return (
    <CorePageLocalizationBoundary>
      <>
        <Breadcrumbs items={[{ label: "Accessibility" }]} />
        <PageHero
          eyebrow="Accessibility Statement"
          title="Built to be usable by everyone"
          lead="This site targets WCAG 2.1 AA. Here's specifically what that means in this codebase."
        />

        <Section title="What we've implemented">
          <ul className="max-w-2xl space-y-2 text-sm text-ink-soft dark:text-parchment-100/70">
            <li>
              <LocalizedText>
                A skip-to-content link for keyboard and screen reader users
              </LocalizedText>
            </li>
            <li>
              <LocalizedText>
                Semantic HTML, including nav, main, section, and headings that
                increment logically
              </LocalizedText>
            </li>
            <li>
              <LocalizedText>
                A visible focus outline on every interactive element, not just
                default browser styling
              </LocalizedText>
            </li>
            <li>
              <LocalizedText>
                Full keyboard operability, including the search dialog and
                mobile menu
              </LocalizedText>
            </li>
            <li>
              <LocalizedText>
                Color contrast checked against WCAG AA ratios for every
                text/background pairing in our palette
              </LocalizedText>
            </li>
            <li>
              <code>
                <LocalizedText>prefers-reduced-motion</LocalizedText>
              </code>{" "}
              <LocalizedText>
                respected globally, including in the animated hero section
              </LocalizedText>
            </li>
            <li>
              <LocalizedText>
                ARIA labels on icon-only buttons, including the mobile menu
              </LocalizedText>
            </li>
          </ul>
        </Section>

        <Section title="Known gaps">
          <p className="max-w-2xl text-sm text-ink-soft dark:text-parchment-100/70">
            <LocalizedText>
              Automated accessibility auditing (e.g. axe-core in CI) is not yet
              wired into our pipeline. We track this point in the site&apos;s
              technical roadmap.
            </LocalizedText>
          </p>
        </Section>

        <Section title="Reporting an issue">
          <p className="max-w-2xl text-sm text-ink-soft dark:text-parchment-100/70">
            <LocalizedText>
              Have you encountered an accessibility barrier? Contact us through
              the
            </LocalizedText>{" "}
            <LocalizedLink
              href="/support"
              className="underline underline-offset-2"
            >
              <LocalizedText>Support</LocalizedText>
            </LocalizedLink>{" "}
            <LocalizedText>page.</LocalizedText>
          </p>
        </Section>
      </>
    </CorePageLocalizationBoundary>
  );
}
