import { withPageSocialMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { CTASection } from "@/components/CTASection";
import { DAPP_URL } from "@/lib/constants";
import { LocalizedText } from "@/components/LocalizedText";

export const metadata: Metadata = withPageSocialMetadata({
  title: "Donate",
  description:
    "Support CeloHT's work directly through the dApp's donation flow without intermediary custody of funds.",
  alternates: { canonical: "/donate" },
});

export default function DonatePage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Donate" }]} />
      <PageHero
        eyebrow="Donate"
        title="Support goes directly to a registered project"
        lead="Donations happen inside the CeloHT dApp and are routed through our open-source DonationManager contract to a specific project. They are never pooled into a general fund that CeloHT can freely control."
      />

      <Section
        eyebrow={<LocalizedText>How it works</LocalizedText>}
        title={<LocalizedText>Three steps</LocalizedText>}
      >
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-gold-500/30 p-6">
            <h3 className="font-semibold">
              1. <LocalizedText>Connect your wallet</LocalizedText>
            </h3>
            <p className="mt-2 text-sm text-ink-soft dark:text-parchment-100/70">
              <LocalizedText>
                Any Valora-compatible or WalletConnect-supported wallet, in the
                dApp.
              </LocalizedText>
            </p>
          </div>
          <div className="rounded-2xl border border-gold-500/30 p-6">
            <h3 className="font-semibold">
              2. <LocalizedText>Choose a project</LocalizedText>
            </h3>
            <p className="mt-2 text-sm text-ink-soft dark:text-parchment-100/70">
              <LocalizedText>
                Pick a registered reforestation project to support directly.
              </LocalizedText>
            </p>
          </div>
          <div className="rounded-2xl border border-gold-500/30 p-6">
            <h3 className="font-semibold">
              3. <LocalizedText>Donate in USDm</LocalizedText>
            </h3>
            <p className="mt-2 text-sm text-ink-soft dark:text-parchment-100/70">
              <LocalizedText>
                Your donation is recorded on-chain and earmarked to that
                project&rsquo;s available balance.
              </LocalizedText>
            </p>
          </div>
        </div>
      </Section>

      <Section
        eyebrow={<LocalizedText>Fee policy</LocalizedText>}
        title={<LocalizedText>0% by default, capped at 5%</LocalizedText>}
      >
        <p className="max-w-3xl text-ink-soft dark:text-parchment-100/75">
          <LocalizedText>
            The platform fee on donations defaults to 0% and is hard-capped at
            5% directly in the smart contract&rsquo;s code. No administrator can
            raise it further without redeploying the contract entirely, which
            would be a publicly visible, auditable change.
          </LocalizedText>
        </p>
      </Section>

      <CTASection
        title="Ready to donate?"
        description="Open the dApp to connect your wallet and support a project directly."
        primary={{ label: "Launch dApp to donate", href: DAPP_URL }}
        secondary={{ label: "Read the donation model", href: "/transparency" }}
        external
      />
    </>
  );
}
