import { withPageSocialMetadata } from "@/lib/seo";
import { LocalizedLink } from "@/components/LocalizedLink";
import type { Metadata } from "next";

import { TechnicalBreadcrumbs as Breadcrumbs } from "@/lib/translations-technical-pages";
import { TechnicalPageText } from "@/lib/translations-technical-pages";
import { TechnicalPageHero as PageHero } from "@/lib/translations-technical-pages";
import { TechnicalPageSection as Section } from "@/lib/translations-technical-pages";
import { StatGrid } from "@/components/StatGrid";
import { TechnicalCTASection as CTASection } from "@/lib/translations-technical-pages";

export const metadata: Metadata = withPageSocialMetadata({
  title: "Impact",
  description:
    "How CeloHT measures success across education, the agent network, and reforestation in concrete, verifiable terms.",
  alternates: { canonical: "/impact" },
});

export default function ImpactPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Impact" }]} />
      <PageHero
        eyebrow="Impact"
        title="Public evidence, not inflated claims"
        lead="CeloHT measures impact in concrete, verifiable terms rather than broad claims. Real public reporting only appears when there is an official reporting period and supporting evidence."
      />

      <Section eyebrow="Current phase" title="Foundation, 2026">
        <StatGrid
          stats={[
            { value: "Phase 1", label: "Current roadmap phase" },
            { value: "Léogâne", label: "Pilot region" },
            { value: "Creole-first", label: "Curriculum language" },
            { value: "3", label: "Permanent pillars" },
          ]}
        />
      </Section>

      <Section eyebrow="Education" title="What we measure">
        <ul className="max-w-2xl space-y-2 text-sm text-ink-soft dark:text-parchment-100/70">
          <li>
            <TechnicalPageText
              text={"Training completion and participation records"}
            />
          </li>
          <li>
            <TechnicalPageText
              text={"Knowledge-check results and learning progress"}
            />
          </li>
          <li>
            <TechnicalPageText
              text={"Session feedback and material relevance"}
            />
          </li>
        </ul>
      </Section>

      <Section eyebrow="Agent Network" title="What we measure">
        <ul className="max-w-2xl space-y-2 text-sm text-ink-soft dark:text-parchment-100/70">
          <li>
            <TechnicalPageText text={"Onboarding and training status"} />
          </li>
          <li>
            <TechnicalPageText
              text={"Service-related activity and local support patterns"}
            />
          </li>
          <li>
            <TechnicalPageText
              text={"Retention and operational quality over time"}
            />
          </li>
        </ul>
      </Section>

      <Section eyebrow="Reforestation" title="What we measure">
        <ul className="max-w-2xl space-y-2 text-sm text-ink-soft dark:text-parchment-100/70">
          <li>
            <TechnicalPageText
              text={"Planting records and supporting evidence"}
            />
          </li>
          <li>
            <TechnicalPageText
              text={"Verification status and monitoring observations"}
            />
          </li>
          <li>
            <TechnicalPageText
              text={"Public reporting tied to official reporting periods"}
            />
          </li>
        </ul>
      </Section>

      <Section
        eyebrow="Public reporting"
        title="2026 report and ongoing measurement"
      >
        <p className="max-w-3xl text-ink-soft dark:text-parchment-100/75">
          <TechnicalPageText
            text={
              "CeloHT's 2026 year-end report documents community engagement and technical testing separately from independently measured outcomes. It does not present the nursery, community guidance, or testnet checks as verified impact totals."
            }
          />{" "}
          <LocalizedLink
            href="/transparency"
            className="underline underline-offset-2"
          >
            <TechnicalPageText text={"Transparency"} />
          </LocalizedLink>{" "}
          <TechnicalPageText text={"for how we report, and"} />{" "}
          <LocalizedLink
            href="/roadmap"
            className="underline underline-offset-2"
          >
            <TechnicalPageText text={"Roadmap"} />
          </LocalizedLink>{" "}
          <TechnicalPageText text={"for the timeline."} />
        </p>
      </Section>

      <CTASection
        title="Follow along as numbers become real"
        description="Impact data will populate this page as programs move from pilot to verified practice."
        primary={{ label: "Read the roadmap", href: "/roadmap" }}
        secondary={{ label: "See how we report", href: "/transparency" }}
      />
    </>
  );
}
