import { withPageSocialMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { TechnicalBreadcrumbs as Breadcrumbs } from "@/lib/translations-technical-pages";
import { TechnicalPageText } from "@/lib/translations-technical-pages";
import { TechnicalCTASection as CTASection } from "@/lib/translations-technical-pages";
import { LaunchDappButton } from "@/components/LaunchDappButton";
import { TechnicalPageHero as PageHero } from "@/lib/translations-technical-pages";
import { TechnicalPageSection as Section } from "@/lib/translations-technical-pages";
import { DAPP_URL } from "@/lib/constants";

export const metadata: Metadata = withPageSocialMetadata({
  title: "CeloHT DApp",
  description:
    "The CeloHT DApp is the product layer for digital payments, learning, agent support, donations, and community participation on Celo.",
  alternates: { canonical: "/dapp" },
});

const features = [
  {
    title: "Wallet connection",
    description:
      "Connect an approved wallet and use the app in a way that matches the Celo ecosystem’s mobile-first access model.",
  },
  {
    title: "USDm contributions",
    description:
      "The current product path supports USDm contributions on Celo Sepolia, subject to wallet, network, and contract availability.",
  },
  {
    title: "Education and onboarding",
    description:
      "The DApp fits within a wider learning model, combining use of USDm, wallet safety, and practical financial literacy.",
  },
  {
    title: "Agent support",
    description:
      "The agent model ties into the product experience by helping users understand how to access assistance locally.",
  },
  {
    title: "Service payments",
    description:
      "The current contract stack includes service-payment flows; the public DApp and contracts repositories remain the source of truth for availability.",
  },
  {
    title: "Reforestation and impact",
    description:
      "Environment and impact tracking are part of the public-facing value proposition and should be independently readable in context.",
  },
];

export default function DAppPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "DApp" }]} />
      <PageHero
        eyebrow="CeloHT DApp"
        title="The product layer for the ecosystem"
        lead="The CeloHT DApp is the user-facing application where the education, payment, agent, donation, and impact model come together."
      />

      <Section
        eyebrow="What it does"
        title="Built to help real people participate"
      >
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-navy-700/15 p-6"
            >
              <h2 className="font-display text-2xl font-semibold">
                {<TechnicalPageText text={feature.title} />}
              </h2>
              <p className="mt-3 text-sm text-ink-soft">
                {<TechnicalPageText text={feature.description} />}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Product positioning"
        title="A core CeloHT experience, not a side feature"
      >
        <div className="max-w-3xl space-y-4 text-ink-soft">
          <p>
            <TechnicalPageText
              text={
                "The DApp is not a technical appendix to the website. It is one of the core public experiences through which people can learn, connect, transact, support initiatives, and participate in community processes."
              }
            />
          </p>
          <p>
            <TechnicalPageText
              text={
                "It works best in relation to the wider CeloHT ecosystem: education teaches the fundamentals, agents provide trusted local support, payments flow through wallet-compatible tools, and transparent reporting keeps the larger mission understandable."
              }
            />
          </p>
        </div>
      </Section>

      <Section eyebrow="Launch" title="Try the product">
        <div className="rounded-2xl border border-gold-500/30 bg-gold-500/10 p-6 sm:p-8">
          <p className="max-w-2xl text-ink-soft">
            <TechnicalPageText
              text={
                "Use the DApp to explore the product experience, connect a wallet, and continue into the broader CeloHT ecosystem with appropriate wallet and network guidance."
              }
            />
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <LaunchDappButton size="lg" />
            <a
              href={DAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold underline-offset-4 hover:underline"
            >
              <TechnicalPageText text={"Open directly"} />
            </a>
          </div>
        </div>
      </Section>

      <CTASection
        title="Need the bigger picture?"
        description="Read the ecosystem architecture, impact model, and governance before using the DApp in context."
        primary={{ label: "Explore technology", href: "/technology" }}
        secondary={{ label: "Read governance", href: "/governance" }}
      />
    </>
  );
}
