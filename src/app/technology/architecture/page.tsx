import { withPageSocialMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { Fragment } from "react";
import { TechnicalBreadcrumbs as Breadcrumbs } from "@/lib/translations-technical-pages";
import { TechnicalPageText } from "@/lib/translations-technical-pages";
import { TechnicalCTASection as CTASection } from "@/lib/translations-technical-pages";
import { TechnicalPageHero as PageHero } from "@/lib/translations-technical-pages";
import { TechnicalPageSection as Section } from "@/lib/translations-technical-pages";

export const metadata: Metadata = withPageSocialMetadata({
  title: "Technology Architecture",
  description:
    "A plain-language explanation of how CeloHT connects education, wallets, community agents, and reforestation within the Celo ecosystem.",
  alternates: { canonical: "/technology/architecture" },
});

const flow = [
  "Users",
  "CeloHT website and DApp",
  "Wallets",
  "Celo network",
  "Digital assets and payments",
  "Agents + education + community + reforestation",
];

export default function ArchitecturePage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Technology", href: "/technology" },
          { label: "Architecture" },
        ]}
      />
      <PageHero
        eyebrow="Architecture"
        title="A clear system, not a mysterious stack"
        lead="CeloHT uses a simple layered model: people, digital tools, wallet access, public blockchain infrastructure, and local community programs."
      />

      <Section eyebrow="For everyone" title="How the ecosystem works">
        <div className="rounded-3xl border border-navy-700/15 p-6 sm:p-8">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-center">
            {flow.map((step, index) => (
              <Fragment key={step}>
                <div
                  key={step}
                  className="min-w-[180px] rounded-2xl border border-navy-700/15 bg-parchment-50 px-4 py-3 text-center text-sm font-medium"
                >
                  {<TechnicalPageText text={step} />}
                </div>
                {index < flow.length - 1 && (
                  <span
                    key={`${step}-arrow`}
                    aria-hidden="true"
                    className="text-2xl text-gold-700"
                  >
                    ↓
                  </span>
                )}
              </Fragment>
            ))}
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Technical description"
        title="How the system is organized"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-navy-700/15 p-6">
            <h2 className="font-display text-2xl font-semibold">
              <TechnicalPageText text={"Application layer"} />
            </h2>
            <p className="mt-3 text-sm text-ink-soft">
              <TechnicalPageText
                text={
                  "The public-facing website and the DApp provide access points for information, onboarding, education, community coordination, and product interactions. They are designed to communicate clearly before code becomes the primary experience."
                }
              />
            </p>
          </div>
          <div className="rounded-2xl border border-navy-700/15 p-6">
            <h2 className="font-display text-2xl font-semibold">
              <TechnicalPageText text={"Wallet and chain layer"} />
            </h2>
            <p className="mt-3 text-sm text-ink-soft">
              <TechnicalPageText
                text={
                  "Celo provides the underlying blockchain environment. Wallet support and stablecoin use are part of the practical user experience, while CeloHT focuses on education, access, and human coordination rather than operating the chain itself."
                }
              />
            </p>
          </div>
          <div className="rounded-2xl border border-navy-700/15 p-6">
            <h2 className="font-display text-2xl font-semibold">
              <TechnicalPageText text={"Community layer"} />
            </h2>
            <p className="mt-3 text-sm text-ink-soft">
              <TechnicalPageText
                text={
                  "Agents and local participants turn technical access into practical literacy and local trust. This is where the system becomes useful in real communities."
                }
              />
            </p>
          </div>
          <div className="rounded-2xl border border-navy-700/15 p-6">
            <h2 className="font-display text-2xl font-semibold">
              <TechnicalPageText text={"Impact and verification layer"} />
            </h2>
            <p className="mt-3 text-sm text-ink-soft">
              <TechnicalPageText
                text={
                  "Public data, verifiable records, and a transparent reporting model help distinguish action from aspiration. The architecture is designed so evidence can be checked by participants and observers."
                }
              />
            </p>
          </div>
        </div>
      </Section>

      <CTASection
        title="Go deeper into the technical stack"
        description="Learn how the smart contracts and DApp fit into the design and governance model."
        primary={{
          label: "Review smart contracts",
          href: "/technology/smart-contracts",
        }}
        secondary={{ label: "Open the DApp", href: "/dapp" }}
      />
    </>
  );
}
