import { withPageSocialMetadata } from "@/lib/seo";
import { LocalizedLink } from "@/components/LocalizedLink";
import type { Metadata } from "next";

import { TechnicalDocumentationArticle as DocumentationArticle } from "@/lib/translations-technical-pages";
import { TechnicalPageText } from "@/lib/translations-technical-pages";

export const metadata: Metadata = withPageSocialMetadata({
  title: "Risks and Protections",
  description:
    "The main user, wallet, smart-contract, and adoption risks CeloHT documents and the protections around them.",
  alternates: { canonical: "/security/risks" },
});

export default function RisksAndProtectionsPage() {
  return (
    <DocumentationArticle
      eyebrow="Security and funding"
      title="Risks and Protections"
      lead="CeloHT is built around financial and blockchain tools that carry real risks. Clear education, cautious product claims, and private vulnerability reporting are part of the protection model."
      sections={[
        {
          title: "Wallet and user risk",
          children: (
            <p className="max-w-3xl text-ink-soft">
              <TechnicalPageText
                text={
                  "A lost seed phrase, leaked private key, phishing message, or mistaken transaction can cause irreversible loss. CeloHT never asks for wallet secrets and directs sensitive security reports to"
                }
              />{" "}
              <a
                href="mailto:security@celoht.com"
                className="font-semibold text-gold-300 hover:text-gold-500"
              >
                <TechnicalPageText text={"security@celoht.com"} />
              </a>
              .
            </p>
          ),
        },
        {
          title: "Smart-contract and network risk",
          children: (
            <p className="max-w-3xl text-ink-soft">
              <TechnicalPageText
                text={
                  "Smart contracts, wallets, RPC providers, stablecoins, and the Celo network can change or fail. The project publishes contract status and addresses only when verified, and separates planned deployments from live deployments."
                }
              />
            </p>
          ),
        },
        {
          title: "Protection practices",
          children: (
            <ul className="max-w-3xl list-disc space-y-3 pl-6 text-ink-soft">
              <li>
                <TechnicalPageText
                  text={
                    "Content Security Policy and security headers for the website."
                  }
                />
              </li>
              <li>
                <TechnicalPageText
                  text={
                    "Automated typecheck, lint, tests, and build verification in the project workflow; additional host or repository controls should be verified in the relevant public configuration."
                  }
                />
              </li>
              <li>
                <TechnicalPageText
                  text={"Education that explains risks before encouraging use."}
                />
              </li>
              <li>
                <TechnicalPageText
                  text={
                    "Public governance and transparency pages that make policy changes inspectable."
                  }
                />
              </li>
            </ul>
          ),
        },
        {
          title: "Continue to the full policy",
          children: (
            <p className="max-w-3xl text-ink-soft">
              <TechnicalPageText text={"Read the"} />{" "}
              <LocalizedLink
                href="/security"
                className="font-semibold text-gold-300 hover:text-gold-500"
              >
                <TechnicalPageText text={"Security Policy"} />
              </LocalizedLink>{" "}
              <TechnicalPageText text={"for reporting instructions and the"} />{" "}
              <LocalizedLink
                href="/no-token-policy"
                className="font-semibold text-gold-300 hover:text-gold-500"
              >
                <TechnicalPageText text={"No-Token Policy"} />
              </LocalizedLink>{" "}
              <TechnicalPageText text={"for project boundaries."} />
            </p>
          ),
        },
      ]}
      previous={{ label: "Documentation", href: "/documentation" }}
      next={{ label: "Funding model", href: "/funding" }}
    />
  );
}
