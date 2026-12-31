import { withPageSocialMetadata } from "@/lib/seo";
import { LocalizedLink } from "@/components/LocalizedLink";
import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { CTASection } from "@/components/CTASection";
import { LocalizedText } from "@/components/LocalizedText";
import { NurseryPhotoGallery } from "@/components/NurseryPhotoGallery";

export const metadata: Metadata = withPageSocialMetadata({
  title: "Reforestation",
  description:
    "Community-led environmental restoration, tree planting support, evidence collection, verification, and transparent public reporting for long-term resilience.",
  alternates: { canonical: "/reforestation" },
});

export default function ReforestationPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Reforestation" }]} />
      <PageHero
        eyebrow="Reforestation"
        title="We treat land as infrastructure, just like financial access"
        lead="Reforestation is a permanent pillar, not a side initiative funded when convenient. The same communities we serve financially are often the ones most exposed to the economic consequences of deforestation. Current reforestation work is framed as evidence-based restoration, with public reporting only when supported by clear records and official reporting periods."
        tone="forest"
      />

      <Section
        title={
          <LocalizedText>
            Why this belongs in a financial initiative
          </LocalizedText>
        }
      >
        <p className="max-w-3xl text-ink-soft dark:text-parchment-100/75">
          <LocalizedText>
            Haiti faces serious environmental challenges, including significant
            deforestation. Communities that depend on agriculture and natural
            resources feel that impact directly in their economic security. We
            see environmental health and financial health as connected, not as
            separate goals competing for attention.
          </LocalizedText>
        </p>
      </Section>

      <Section
        eyebrow={<LocalizedText>How it works</LocalizedText>}
        title={<LocalizedText>Evidence-based workflow</LocalizedText>}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-forest-500/30 p-6">
            <h3 className="font-semibold">
              <LocalizedText>Planting activity</LocalizedText>
            </h3>
            <p className="mt-2 text-sm text-ink-soft dark:text-parchment-100/70">
              <LocalizedText>
                Community-led environmental restoration begins with local
                planting activity and participation.
              </LocalizedText>
            </p>
          </div>
          <div className="rounded-2xl border border-forest-500/30 p-6">
            <h3 className="font-semibold">
              <LocalizedText>Evidence collection</LocalizedText>
            </h3>
            <p className="mt-2 text-sm text-ink-soft dark:text-parchment-100/70">
              <LocalizedText>
                Records may include location, species, quantity, participants,
                photographs, and other appropriate documentation.
              </LocalizedText>
            </p>
          </div>
          <div className="rounded-2xl border border-forest-500/30 p-6">
            <h3 className="font-semibold">
              <LocalizedText>Verification</LocalizedText>
            </h3>
            <p className="mt-2 text-sm text-ink-soft dark:text-parchment-100/70">
              <LocalizedText>
                Field evidence is reviewed before any program claim is treated
                as verified impact.
              </LocalizedText>
            </p>
          </div>
          <div className="rounded-2xl border border-forest-500/30 p-6">
            <h3 className="font-semibold">
              <LocalizedText>Monitoring and reporting</LocalizedText>
            </h3>
            <p className="mt-2 text-sm text-ink-soft dark:text-parchment-100/70">
              <LocalizedText>
                Long-term monitoring and public reporting help distinguish
                active restoration from one-time planting activity.
              </LocalizedText>
            </p>
          </div>
        </div>
      </Section>

      <Section
        eyebrow={<LocalizedText>Core principles</LocalizedText>}
        title={<LocalizedText>Structure, not slogans</LocalizedText>}
      >
        <ul className="max-w-3xl space-y-3 text-ink-soft dark:text-parchment-100/75">
          <li>
            <LocalizedText>
              Planting activity is only part of the story; evidence,
              verification, and monitoring matter just as much.
            </LocalizedText>
          </li>
          <li>
            <LocalizedText>
              The program builds on existing local agricultural knowledge
              instead of importing an outside model without adaptation.
            </LocalizedText>
          </li>
          <li>
            <LocalizedText>
              Public reporting remains tied to official evidence and reporting
              periods; no unverified totals are treated as current impact.
            </LocalizedText>
          </li>
        </ul>
      </Section>

      <Section
        eyebrow={<LocalizedText>Current status</LocalizedText>}
        title={
          <LocalizedText>Existing nursery and Léogâne pilot</LocalizedText>
        }
      >
        <p className="max-w-3xl text-ink-soft dark:text-parchment-100/75">
          <LocalizedText>
            CeloHT publicly presented an existing tree nursery on June 11, 2026.
            A pilot project is being developed in the Fifth Communal Section of
            Palmiste-à-Vin, Léogâne, Haiti, with community and farmer
            engagement, irrigation and water-access challenges, and a need for
            institutional and financial partnerships. April 12, 2027 is a
            planned planting session, not a completed activity.
          </LocalizedText>
        </p>
        <NurseryPhotoGallery />
      </Section>

      <Section
        eyebrow={<LocalizedText>Take action</LocalizedText>}
        title={<LocalizedText>Plant a tree</LocalizedText>}
      >
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <p className="max-w-2xl text-lg leading-8 text-ink-soft dark:text-parchment-100/75">
            <LocalizedText>
              Learn how to choose a young tree, prepare the ground, plant it
              correctly, water it, protect it, and monitor it through
              establishment.
            </LocalizedText>
          </p>
          <LocalizedLink
            href="/en/reforestation/plant-a-tree"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-gold-500 px-5 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-600"
          >
            <LocalizedText>Learn how to plant a tree</LocalizedText>{" "}
            <span aria-hidden="true">→</span>
          </LocalizedLink>
        </div>
      </Section>

      <CTASection
        title="Track our environmental progress"
        description="Once verified planting begins, results will appear on our impact dashboard."
        primary={{ label: "View impact", href: "/impact" }}
        secondary={{ label: "See the full roadmap", href: "/roadmap" }}
      />
    </>
  );
}
