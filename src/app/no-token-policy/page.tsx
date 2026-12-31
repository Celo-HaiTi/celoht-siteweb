import { withPageSocialMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { DocumentationArticle } from "@/components/DocumentationArticle";
import { LocalizedText } from "@/components/LocalizedText";
import { CorePageLocalizationBoundary } from "@/lib/translations-core-pages";

export const metadata: Metadata = withPageSocialMetadata({
  title: "No-Token Status and Policy",
  description:
    "CeloHT's explicit policy that it has not created, issued, or planned a CeloHT token.",
  alternates: { canonical: "/no-token-policy" },
});

export default function NoTokenPolicyPage() {
  return (
    <CorePageLocalizationBoundary>
      <DocumentationArticle
        eyebrow="Governance and legal"
        title="No-Token Status and Policy"
        lead="CeloHT has not created, issued, or planned a native project token of its own. This policy is published separately so the position is easy to find and independently evaluate."
        sections={[
          {
            title: "What the policy means",
            children: (
              <ul className="max-w-3xl list-disc space-y-3 pl-6 text-ink-soft">
                <li>
                  <LocalizedText>
                    CeloHT is not a blockchain, Layer 1 network, token project,
                    speculative investment product, or native-coin issuer.
                  </LocalizedText>
                </li>
                <li>
                  <LocalizedText>
                    CELO and USDm are assets of the Celo ecosystem, not
                    CeloHT-issued assets.
                  </LocalizedText>
                </li>
                <li>
                  <LocalizedText>
                    CeloHT governance is role-based and is not token-weighted.
                  </LocalizedText>
                </li>
              </ul>
            ),
          },
          {
            title: "Why this is published separately",
            children: (
              <p className="max-w-3xl text-ink-soft">
                <LocalizedText>
                  Projects in the crypto and fintech space can change direction
                  without making that change easy to find. A standalone policy
                  makes any future departure visible, deliberate, and subject to
                  the published governance process.
                </LocalizedText>
              </p>
            ),
          },
          {
            title: "Changing the policy",
            children: (
              <p className="max-w-3xl text-ink-soft">
                <LocalizedText>
                  Any change would require the governance process, public
                  discussion, and the applicable comment period. Until an
                  official public change is documented, this no-token policy
                  remains the CeloHT position.
                </LocalizedText>
              </p>
            ),
          },
        ]}
        previous={{ label: "Governance", href: "/governance" }}
        next={{ label: "Brand identity", href: "/brand-identity" }}
      />
    </CorePageLocalizationBoundary>
  );
}
