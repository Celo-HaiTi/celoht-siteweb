import { withPageSocialMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { CTASection } from "@/components/CTASection";
import { LocalizedLink } from "@/components/LocalizedLink";
import { LocalizedText } from "@/components/LocalizedText";

export const metadata: Metadata = withPageSocialMetadata({
  title: "2027 Roadmap",
  description:
    "CeloHT's 2027 priorities for testnet reliability, Academy development, community testing, the Agent Network, and the Léogâne reforestation pilot.",
  alternates: { canonical: "/roadmap" },
});

const priorities = [
  {
    status: "Completed",
    title: "2026 foundations",
    items: [
      "Agent Network initial cohort participation",
      "Existing tree nursery publicly presented on June 11, 2026",
      "Palmiste-à-Vin pilot foundation established",
      "Celo Sepolia dApp testing and December 19 technical audit",
      "Academy community-testing announcement published on December 24",
    ],
  },
  {
    status: "Ongoing",
    title: "Technical and product development",
    items: [
      "Improve dApp technical reliability",
      "Resolve backend infrastructure and rate-limit-store availability",
      "Advance Celo Sepolia testnet verification",
      "Verify wallet-signing operations and state-changing transactions",
      "Do not describe testnet activity as production readiness",
    ],
  },
  {
    status: "Ongoing",
    title: "Education and CeloHT Academy",
    items: [
      "Improve written lessons, exercises, and assessments",
      "Expand responsible community testing",
      "Complete linguistic review across five supported languages",
      "Complete academic review and approval processes where available",
      "Publish course statistics only where supported by repository evidence",
    ],
  },
  {
    status: "Objective",
    title: "Community and Agent Network",
    items: [
      "Develop the Agent Network responsibly",
      "Distinguish initial participation from active contribution",
      "Address insecurity and difficult participation conditions",
      "Maintain voluntary, unpaid participation without a joining fee",
    ],
  },
  {
    status: "Objective",
    title: "Reforestation and partnerships",
    items: [
      "Support the Léogâne pilot and community/farmer engagement",
      "Address irrigation and water-access challenges",
      "Seek institutional and financial partnerships",
      "Keep April 12, 2027 as a planned planting activity",
    ],
  },
  {
    status: "Objective",
    title: "Transparency and impact",
    items: [
      "Improve impact measurement and evidence collection",
      "Publish documented progress without invented totals",
      "Separate completed work, testing, and future plans",
      "Track partnerships and funding only when confirmed",
    ],
  },
] as const;

export default function RoadmapPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Roadmap" }]} />
      <PageHero
        eyebrow="2027 Roadmap"
        title="Build reliability before expansion"
        lead="CeloHT's priorities reflect completed 2026 foundations, ongoing development, and conditional objectives. Testnet progress is not presented as production readiness."
      />

      <Section>
        <div className="grid gap-5 lg:grid-cols-2">
          {priorities.map((priority) => (
            <article
              key={priority.title}
              className="rounded-2xl border border-navy-700/15 bg-white p-6 sm:p-8"
            >
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-2xl font-semibold">
                  {priority.title}
                </h2>
                <span className="rounded-full bg-gold-500/15 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-gold-800">
                  <LocalizedText>{priority.status}</LocalizedText>
                </span>
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-ink-soft">
                {priority.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500"
                    />
                    <LocalizedText>{item}</LocalizedText>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Annual report"
        title="Review 2026 before 2027 priorities"
      >
        <p className="max-w-3xl leading-7 text-ink-soft">
          <LocalizedText>The</LocalizedText>{" "}
          <LocalizedLink
            href="/reports/2026"
            className="font-semibold underline"
          >
            <LocalizedText>CeloHT 2026 Year-End Report</LocalizedText>
          </LocalizedLink>{" "}
          <LocalizedText>
            documents completed activity, existing infrastructure, community
            engagement, testnet development, challenges, and planned work.
          </LocalizedText>
        </p>
      </Section>

      <CTASection
        title="Follow progress with context"
        description="Monthly updates and public evidence should distinguish activity from verified outcomes."
        primary={{
          label: "Read transparency practices",
          href: "/transparency",
        }}
        secondary={{ label: "View the 2026 report", href: "/reports/2026" }}
      />
    </>
  );
}
