import type { Metadata } from "next";
import Image from "next/image";
import {
  CircleDollarSign,
  Fuel,
  Network,
  WalletCards,
  type LucideIcon,
} from "lucide-react";
import { TechnicalBreadcrumbs as Breadcrumbs } from "@/lib/translations-technical-pages";
import { TechnicalPageText } from "@/lib/translations-technical-pages";
import { TechnicalPageHero as PageHero } from "@/lib/translations-technical-pages";
import { TechnicalPageSection as Section } from "@/lib/translations-technical-pages";
import { TechnicalCTASection as CTASection } from "@/lib/translations-technical-pages";
import { WalletConnectivitySection } from "@/components/WalletConnectivitySection";
import { assetPath } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Technology",
  description:
    "How CeloHT uses Celo, CELO, USDm, Valora, MiniPay, and WalletConnect as wallet and payment infrastructure we build on, not products we own.",
  alternates: { canonical: "/technology" },
};

type TechnologyCard = {
  number: string;
  title: string;
  label: string;
  description: string;
  icon: LucideIcon;
  logo?: string;
};

const technologyCards: TechnologyCard[] = [
  {
    number: "01",
    title: "Celo",
    label: "Base network",
    description:
      "A public Layer-1 blockchain built for mobile-first access, using Proof-of-Stake consensus and EVM compatibility. CeloHT uses Celo as the ecosystem environment for education and testnet development.",
    icon: Network,
    logo: "/celo-logo.png",
  },
  {
    number: "02",
    title: "USDm",
    label: "Stable-value payments",
    description:
      "A US-dollar-denominated stable-value digital asset used in supported Celo ecosystem applications. CeloHT does not own or operate USDm.",
    icon: CircleDollarSign,
    logo: "/usdm-logo.svg",
  },
  {
    number: "03",
    title: "CELO",
    label: "Network utility",
    description:
      "The network's native asset, used for transaction fees and governance within the Celo protocol itself. We teach users what it is without positioning it as our primary product.",
    icon: Fuel,
  },
  {
    number: "04",
    title: "Valora",
    label: "Mobile wallet",
    description:
      "A mobile wallet built for simplicity, letting users send and receive USDm and CELO without needing to understand everything under the hood. CeloHT does not own or operate it.",
    icon: WalletCards,
    logo: "/valora-app-icon.webp",
  },
] as const;

export default function TechnologyPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Technology" }]} />
      <PageHero
        eyebrow="Technology"
        title="Infrastructure we use, not infrastructure we own"
        lead="Celo, CELO, USDm, and Valora are our technical foundation. CeloHT doesn't operate any of them. We build the education and community programs that help make them accessible."
      />

      <Section
        eyebrow="Current development status"
        title="Celo Sepolia testnet, not a mainnet product"
      >
        <p className="max-w-3xl text-ink-soft dark:text-parchment-100/75">
          <TechnicalPageText
            text={
              "The dApp is undergoing testing on Celo Sepolia (Chain ID 11142220). A December 19, 2026 audit reported 141 automated tests passed, 14 browser end-to-end tests passed, lint and TypeScript checks passed, a custom-domain build passed, and the public endpoint returned HTTP 200. Read-only checks confirmed the configured network and deployed contract code."
            }
          />
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-ink-soft dark:text-parchment-100/70">
          <TechnicalPageText
            text={
              "Backend health returned HTTP 503 because the rate-limit store was unavailable. These checks do not verify successful real wallet-signing operations or state-changing blockchain transactions. The dApp remains in testnet development, not a fully operational mainnet product."
            }
          />
        </p>
      </Section>

      <Section eyebrow="Core infrastructure" title="The infrastructure layer">
        <div className="grid gap-5 sm:grid-cols-2">
          {technologyCards.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                className="group relative flex h-full min-h-64 flex-col overflow-hidden rounded-2xl border border-parchment-100/12 bg-[linear-gradient(145deg,rgba(16,38,64,0.9),rgba(6,20,38,0.98))] p-6 shadow-[0_18px_50px_rgba(2,8,20,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/45 hover:shadow-[0_24px_60px_rgba(2,8,20,0.32)] sm:p-7"
              >
                <div
                  className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gold-500/8 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold-500/25 bg-gold-500/10 text-gold-300">
                    {card.logo ? (
                      <Image
                        src={assetPath(card.logo)}
                        alt=""
                        width={44}
                        height={44}
                        className="h-full w-full rounded-[0.65rem] object-cover"
                      />
                    ) : (
                      <Icon size={21} aria-hidden="true" />
                    )}
                  </div>
                  <span className="font-mono text-[0.62rem] tracking-[0.16em] text-parchment-100/40">
                    {<TechnicalPageText text={card.number} />}
                  </span>
                </div>
                <div className="relative mt-7">
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-gold-300">
                    {<TechnicalPageText text={card.label} />}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-parchment-50">
                    {<TechnicalPageText text={card.title} />}
                  </h3>
                </div>
                <p className="relative mt-4 text-sm leading-7 text-parchment-100/70">
                  {<TechnicalPageText text={card.description} />}
                </p>
              </article>
            );
          })}
        </div>
      </Section>

      <Section
        eyebrow="Not a permanent, exclusive choice"
        title="Governed, not assumed"
      >
        <p className="max-w-3xl text-ink-soft dark:text-parchment-100/75">
          <TechnicalPageText
            text={
              "Celo and Valora are our current standard, but we’re aware the crypto ecosystem keeps evolving. Any change to this foundational technology has to go through our governance process and be documented publicly."
            }
          />
        </p>
      </Section>

      <WalletConnectivitySection />

      <CTASection
        title="See the architecture behind it"
        description="Our public documentation covers the technical layers of the CeloHT ecosystem in full detail."
        primary={{
          label: "Read technical documentation",
          href: "/documentation",
        }}
        secondary={{ label: "View governance", href: "/governance" }}
      />
    </>
  );
}
