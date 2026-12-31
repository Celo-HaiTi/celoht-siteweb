import { withPageSocialMetadata } from "@/lib/seo";
import { LocalizedLink } from "@/components/LocalizedLink";
import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { LocalizedText } from "@/components/LocalizedText";
import { CorePageLocalizationBoundary } from "@/lib/translations-core-pages";

export const metadata: Metadata = withPageSocialMetadata({
  title: "Cookies",
  description: "CeloHT's cookie policy. We use no tracking cookies.",
  alternates: { canonical: "/cookies" },
});

export default function CookiesPage() {
  return (
    <CorePageLocalizationBoundary>
      <>
        <Breadcrumbs items={[{ label: "Cookies" }]} />
        <PageHero
          eyebrow="Cookies"
          title="We don't use tracking cookies"
          lead="This page exists to say plainly what we do and don't store in your browser."
        />

        <Section title="What we store">
          <div className="max-w-2xl space-y-4 text-sm text-ink-soft dark:text-parchment-100/70">
            <p>
              <strong className="text-ink dark:text-parchment-100">
                <LocalizedText>Visual identity</LocalizedText>
              </strong>
              :{" "}
              <LocalizedText>
                CeloHT uses one permanent navy and gold visual system. No theme
                preference is stored between visits. Never transmitted to a
                server.
              </LocalizedText>
            </p>
            <p>
              <strong className="text-ink dark:text-parchment-100">
                <LocalizedText>Service worker cache</LocalizedText>
              </strong>
              :{" "}
              <LocalizedText>
                A small set of static assets (logo, icons) is cached locally for
                offline resilience, per our
              </LocalizedText>{" "}
              <LocalizedLink
                href="/accessibility"
                className="underline underline-offset-2"
              >
                <LocalizedText>Progressive Web App support</LocalizedText>
              </LocalizedLink>
              .
            </p>
          </div>
        </Section>

        <Section title="What we don't use">
          <ul className="max-w-2xl space-y-2 text-sm text-ink-soft dark:text-parchment-100/70">
            <li>
              <LocalizedText>No third-party analytics scripts</LocalizedText>
            </li>
            <li>
              <LocalizedText>No advertising cookies or pixels</LocalizedText>
            </li>
            <li>
              <LocalizedText>No cross-site tracking of any kind</LocalizedText>
            </li>
          </ul>
        </Section>

        <Section title="Third parties">
          <p className="max-w-2xl text-sm text-ink-soft dark:text-parchment-100/70">
            <LocalizedText>
              Links to X, Medium, and the CeloHT DApp lead to sites with their
              own cookie practices, outside our control.
            </LocalizedText>
          </p>
        </Section>
      </>
    </CorePageLocalizationBoundary>
  );
}
