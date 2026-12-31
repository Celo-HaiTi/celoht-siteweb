import { withPageSocialMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";
import { LocalizedLink } from "@/components/LocalizedLink";
import { LocalizedNav } from "@/components/LocalizedNav";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { LocalizedText } from "@/components/LocalizedText";
import { assetPath } from "@/lib/constants";

export const metadata: Metadata = withPageSocialMetadata({
  title: "Brand Identity",
  description:
    "CeloHT's public brand identity, logo usage, colors, and accurate project description.",
  alternates: { canonical: "/brand-identity" },
});

export default function BrandIdentityPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Documentation", href: "/documentation" },
          { label: "Brand Identity" },
        ]}
      />
      <PageHero
        eyebrow="Governance and legal"
        title="Brand Identity"
        lead="CeloHT combines Haitian context, open-source technology, and institutional clarity. This page gives the public language and visual basics needed to represent the project accurately."
      />
      <Section title={<LocalizedText>The mark</LocalizedText>}>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <Image
            src={assetPath("/celoht-logo.webp")}
            alt="CeloHT"
            width={96}
            height={96}
            className="h-24 w-24 rounded-xl"
          />
          <p className="max-w-2xl text-ink-soft">
            <LocalizedText>
              Use the CeloHT logo without alteration and leave clear space
              around it. The logo should communicate precision, movement,
              confidence, and a Haitian point of view without looking like a
              speculative or meme-crypto brand.
            </LocalizedText>
          </p>
        </div>
      </Section>
      <Section title={<LocalizedText>The visual system</LocalizedText>}>
        <p className="max-w-3xl text-ink-soft">
          <LocalizedText>
            The website uses one deep navy canvas, restrained surface overlays,
            subtle borders, readable light text, and CeloHT yellow as a
            controlled accent for primary actions and highlights. The system is
            intentionally calm, technological, and accessible.
          </LocalizedText>
        </p>
      </Section>
      <Section title={<LocalizedText>The accurate description</LocalizedText>}>
        <p className="max-w-3xl text-ink-soft">
          <LocalizedText>
            CeloHT is a community-driven, open-source Haitian initiative built
            within the Celo ecosystem to expand financial inclusion through
            education, community agents, digital payments, entrepreneurship, and
            reforestation.
          </LocalizedText>
        </p>
      </Section>
      <LocalizedNav
        label="Documentation navigation"
        className="mx-auto flex max-w-6xl flex-col gap-4 border-t border-parchment-100/10 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6"
      >
        <LocalizedLink
          href="/no-token-policy"
          className="text-sm font-semibold text-gold-300 hover:text-gold-500"
        >
          ← <LocalizedText>No-token policy</LocalizedText>
        </LocalizedLink>
        <LocalizedLink
          href="/"
          className="text-sm text-parchment-100/70 hover:text-parchment-50"
        >
          <LocalizedText>Home</LocalizedText>
        </LocalizedLink>
        <LocalizedLink
          href="/project-vision"
          className="text-sm font-semibold text-gold-300 hover:text-gold-500"
        >
          <LocalizedText>Project vision</LocalizedText> →
        </LocalizedLink>
      </LocalizedNav>
    </>
  );
}
