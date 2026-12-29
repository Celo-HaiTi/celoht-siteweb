import type { Metadata } from "next";
import { TechnicalBreadcrumbs as Breadcrumbs } from "@/lib/translations-technical-pages";
import { TechnicalPageText } from "@/lib/translations-technical-pages";
import { TechnicalPageHero as PageHero } from "@/lib/translations-technical-pages";
import { TechnicalPageSection as Section } from "@/lib/translations-technical-pages";
import { TechnicalCTASection as CTASection } from "@/lib/translations-technical-pages";

export const metadata: Metadata = {
  title: "Agent Network",
  description:
    "A planned, designed, and in-development community support network for local onboarding, education, digital payment assistance, and trusted service flows.",
  alternates: { canonical: "/agent-network" },
};

const steps = [
  "Complete the full education program",
  "Demonstrate a solid understanding of the basics, including Valora and seed-phrase security",
  "Commit to the community's operational standards",
  "Get sign-off from a local network coordinator",
];

export default function AgentNetworkPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Agent Network" }]} />
      <PageHero
        eyebrow="Pillar 02 · Agent Network"
        title="Trust is a human problem, not just a design problem"
        lead="An app alone doesn't build confidence in a new financial tool. A trained person in the community can. That's the purpose of CeloHT's agent network. Current Agent Network work remains planned and in development, with operational status reported only when supported by clear public evidence."
      />

      <Section
        eyebrow="2026 participation"
        title="Initial cohort and active contribution"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-navy-700/15 p-5">
            <p className="font-mono text-xs uppercase tracking-wide text-gold-800">
              <TechnicalPageText text={"Initial cohort"} />
            </p>
            <p className="mt-3 text-3xl font-semibold">
              <TechnicalPageText text={"38 participants"} />
            </p>
            <p className="mt-2 text-sm text-ink-soft">
              <TechnicalPageText text={"23 in Haiti · 15 in the diaspora"} />
            </p>
          </div>
          <div className="rounded-xl border border-navy-700/15 p-5">
            <p className="font-mono text-xs uppercase tracking-wide text-gold-800">
              <TechnicalPageText text={"Year-end active tracking"} />
            </p>
            <p className="mt-3 text-3xl font-semibold">
              <TechnicalPageText text={"9 contributors"} />
            </p>
            <p className="mt-2 text-sm text-ink-soft">
              <TechnicalPageText
                text={"Haiti 1 · Brazil 1 · Chile 3 · United States 4"}
              />
            </p>
          </div>
        </div>
        <p className="mt-5 max-w-3xl text-sm leading-7 text-ink-soft">
          <TechnicalPageText
            text={
              "Initial participation and year-end active contribution are separate measures. Participation was voluntary and unpaid, and there was no joining fee. Insecurity, violence, displacement, and difficult operating conditions in Haiti affected participation."
            }
          />
        </p>
      </Section>

      <Section eyebrow="What an agent does" title="Four responsibilities">
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            "Supports local onboarding and education for digital finance tools",
            "Helps new participants set up and understand supported wallets, including Valora where applicable",
            "Provides peer-to-peer support and local service-flow guidance",
            "Acts as a local point of contact for ongoing questions and responsible access",
          ].map((item) => (
            <div
              key={item}
              className="rounded-xl border border-navy-700/15 p-5 text-sm text-ink-soft dark:border-parchment-100/10 dark:text-parchment-100/70"
            >
              {<TechnicalPageText text={item} />}
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Operating standards" title="How agents work">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-navy-700/15 p-5 dark:border-parchment-100/10">
            <h3 className="font-semibold">
              <TechnicalPageText text={"Fee transparency"} />
            </h3>
            <p className="mt-2 text-sm text-ink-soft dark:text-parchment-100/70">
              <TechnicalPageText
                text={
                  "Any fee must be disclosed clearly before a transaction happens."
                }
              />
            </p>
          </div>
          <div className="rounded-xl border border-navy-700/15 p-5 dark:border-parchment-100/10">
            <h3 className="font-semibold">
              <TechnicalPageText text={"Identity verification"} />
            </h3>
            <p className="mt-2 text-sm text-ink-soft dark:text-parchment-100/70">
              <TechnicalPageText
                text={
                  "A lightweight process adapted to local context, reducing fraud without creating unreasonable barriers."
                }
              />
            </p>
          </div>
          <div className="rounded-xl border border-navy-700/15 p-5 dark:border-parchment-100/10">
            <h3 className="font-semibold">
              <TechnicalPageText text={"Ongoing training"} />
            </h3>
            <p className="mt-2 text-sm text-ink-soft dark:text-parchment-100/70">
              <TechnicalPageText
                text={
                  "Regular refresher sessions, not a one-time certification."
                }
              />
            </p>
          </div>
          <div className="rounded-xl border border-navy-700/15 p-5 dark:border-parchment-100/10">
            <h3 className="font-semibold">
              <TechnicalPageText text={"Code of conduct"} />
            </h3>
            <p className="mt-2 text-sm text-ink-soft dark:text-parchment-100/70">
              <TechnicalPageText
                text={
                  "Specific standards designed to protect users from exploitation."
                }
              />
            </p>
          </div>
        </div>
      </Section>

      <Section eyebrow="Becoming an agent" title="Four steps">
        <ol className="max-w-2xl space-y-3">
          {steps.map((step, index) => (
            <li key={step} className="flex items-start gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-950 font-mono text-sm text-parchment-50 dark:bg-gold-500 dark:text-navy-950">
                {index + 1}
              </span>
              <span className="pt-1 text-sm text-ink-soft dark:text-parchment-100/70">
                {<TechnicalPageText text={step} />}
              </span>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        eyebrow="Connection to Reforestation"
        title="Many agents wear two hats"
      >
        <p className="max-w-3xl text-ink-soft dark:text-parchment-100/75">
          <TechnicalPageText
            text={
              "Some community agents also take on responsibility for coordinating local reforestation activity, creating a direct operational link between financial inclusion and environmental sustainability."
            }
          />
        </p>
      </Section>

      <CTASection
        title="Interested in becoming an agent?"
        description="Reach out through our community channels to learn about the current education cohort in your area."
        primary={{ label: "Get involved", href: "/community" }}
        secondary={{
          label: "See the reforestation link",
          href: "/reforestation",
        }}
      />
    </>
  );
}
