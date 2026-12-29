import type { Metadata } from "next";
import Image from "next/image";
import { TechnicalBreadcrumbs as Breadcrumbs } from "@/lib/translations-technical-pages";
import { TechnicalPageText } from "@/lib/translations-technical-pages";
import { TechnicalPageHero as PageHero } from "@/lib/translations-technical-pages";
import { TechnicalPageSection as Section } from "@/lib/translations-technical-pages";
import { TechnicalCTASection as CTASection } from "@/lib/translations-technical-pages";
import { assetPath } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Education",
  description:
    "Financial literacy, Web3 education, wallet safety, and practical Celo learning for communities building digital confidence and responsible financial access.",
  alternates: { canonical: "/education" },
};

const modules = [
  {
    title: "Financial literacy",
    detail:
      "Budgeting, saving, risk management, and the difference between helpful tools and risky shortcuts.",
    before: "Any digital financial workflow",
  },
  {
    title: "Web3 & blockchain fundamentals",
    detail:
      "Plain-language explanations of wallets, onchain records, transaction basics, and digital trust.",
    before: "Wallet setup",
  },
  {
    title: "Wallet safety & digital security",
    detail:
      "Seed phrases, scam awareness, account recovery, and safe use of supported wallets such as Valora, MiniPay, or WalletConnect-compatible options where applicable.",
    before: "Any live transaction",
  },
  {
    title: "Practical Celo education",
    detail:
      "How the Celo ecosystem fits into digital payments, community services, and responsible everyday access.",
    before: "Operational participation",
  },
];

export default function EducationPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Education" }]} />
      <PageHero
        eyebrow="Education"
        title="Understanding comes before access"
        lead="Give communities the financial, blockchain, and digital skills they need to use digital financial services with real confidence before they're ever handed a specific tool or workflow."
        tone="gold"
      />

      <Section eyebrow="Curriculum" title="Four modules, in order">
        <div className="grid gap-4 sm:grid-cols-2">
          {modules.map((module) => (
            <div
              key={module.title}
              className="rounded-2xl border border-gold-500/30 p-6 dark:border-gold-500/20"
            >
              <h3 className="font-display text-xl font-semibold">
                {<TechnicalPageText text={module.title} />}
              </h3>
              <p className="mt-2 text-sm text-ink-soft dark:text-parchment-100/70">
                {<TechnicalPageText text={module.detail} />}
              </p>
              <p className="mt-4 font-mono text-xs uppercase tracking-wide text-gold-800 dark:text-gold-300">
                <TechnicalPageText text={"Delivered before:"} />{" "}
                {<TechnicalPageText text={module.before} />}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Delivery" title="Written, visual, and in person">
        <p className="max-w-3xl text-ink-soft dark:text-parchment-100/75">
          <TechnicalPageText
            text={
              "Material combines written guides, visual diagrams, and in-person community sessions. It is not confined to a single digital channel, since not every participant has reliable connectivity when they need the material most."
            }
          />
        </p>
      </Section>

      <Section
        eyebrow="CeloHT Academy"
        title="Development and responsible community testing"
      >
        <div className="grid items-center gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
          <div>
            <p className="max-w-3xl text-ink-soft dark:text-parchment-100/75">
              <TechnicalPageText
                text={
                  "The Academy is using written lessons, exercises, assessments, and progression based on passing assessments. It supports Haitian Creole, English, Spanish, French, and Brazilian Portuguese. A community testing announcement was published on December 24, 2026."
                }
              />
            </p>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-ink-soft dark:text-parchment-100/70">
              <TechnicalPageText
                text={
                  "Technical development, course structures, community testing, linguistic review, and academic review and approval are separate stages. Community testing does not establish academic accreditation or completed academic validation."
                }
              />
            </p>
          </div>

          <figure className="group relative isolate overflow-hidden rounded-[1.75rem] border border-gold-300/25 bg-navy-950 p-2 shadow-[0_24px_70px_rgba(2,12,24,0.28)] ring-1 ring-gold-300/10">
            <div className="relative aspect-video overflow-hidden rounded-[1.25rem]">
              <Image
                src={assetPath("/celoht-academy.jpg")}
                alt="CeloHT Academy learning platform"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                priority
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/35 via-transparent to-gold-300/[0.04]"
                aria-hidden="true"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-3 px-3 py-3 sm:px-4">
              <span className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-gold-300">
                <TechnicalPageText text="CeloHT Academy" />
              </span>
              <span className="rounded-full border border-gold-300/20 bg-gold-500/10 px-2.5 py-1 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-gold-300">
                <TechnicalPageText text="In development" />
              </span>
            </figcaption>
          </figure>
        </div>
      </Section>

      <Section eyebrow="Measuring effectiveness" title="What we track">
        <ul className="max-w-2xl space-y-2 text-sm text-ink-soft dark:text-parchment-100/70">
          <li>
            <TechnicalPageText
              text={
                "Number of people who complete at least one training module"
              }
            />
          </li>
          <li>
            <TechnicalPageText
              text={"Pass rate on a basic knowledge assessment"}
            />
          </li>
          <li>
            <TechnicalPageText
              text={
                "Structured community feedback collected after each session"
              }
            />
          </li>
        </ul>
      </Section>

      <CTASection
        title="Education leads into the agent network"
        description="Once someone completes core training, the next step is understanding how community agents put that knowledge to work."
        primary={{ label: "Meet the agent network", href: "/agent-network" }}
        secondary={{
          label: "See the technology behind it",
          href: "/technology",
        }}
      />
    </>
  );
}
