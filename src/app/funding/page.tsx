import { withPageSocialMetadata } from "@/lib/seo";
import { LocalizedLink } from "@/components/LocalizedLink";
import type { Metadata } from "next";

import { TechnicalDocumentationArticle as DocumentationArticle } from "@/lib/translations-technical-pages";
import { TechnicalPageText } from "@/lib/translations-technical-pages";

export const metadata: Metadata = withPageSocialMetadata({
  title: "Funding Model",
  description:
    "CeloHT's published funding model, allocation principles, and long-term sustainability approach.",
  alternates: { canonical: "/funding" },
});

export default function FundingPage() {
  return (
    <DocumentationArticle
      eyebrow="Security and funding"
      title="Funding Model"
      lead="CeloHT documents how support may reach education, agent operations, reforestation, and public infrastructure without offering a native project token or investment product."
      sections={[
        {
          title: "Published sources",
          children: (
            <ul className="max-w-3xl list-disc space-y-3 pl-6 text-ink-soft">
              <li>
                <TechnicalPageText
                  text={"Celo ecosystem grants and aligned programs."}
                />
              </li>
              <li>
                <TechnicalPageText
                  text={"Strategic partnerships tied to specific project work."}
                />
              </li>
              <li>
                <TechnicalPageText
                  text={"Voluntary community contributions."}
                />
              </li>
              <li>
                <TechnicalPageText
                  text={
                    "Direct donations routed to a specific registered project where the DApp flow supports it."
                  }
                />
              </li>
            </ul>
          ),
        },
        {
          title: "What funding is not",
          children: (
            <p className="max-w-3xl text-ink-soft">
              <TechnicalPageText
                text={
                  "CeloHT does not raise funds by selling a native project token, running an ICO or IDO, or offering an investment product. The"
                }
              />{" "}
              <LocalizedLink
                href="/no-token-policy"
                className="font-semibold text-gold-300 hover:text-gold-500"
              >
                <TechnicalPageText text={"No-Token Policy"} />
              </LocalizedLink>{" "}
              <TechnicalPageText text={"is the dedicated public statement."} />
            </p>
          ),
        },
        {
          title: "Allocation and sustainability",
          children: (
            <p className="max-w-3xl text-ink-soft">
              <TechnicalPageText
                text={
                  "Published policy identifies education material, agent-network operations, and reforestation as core uses. The long-term direction is to reduce dependence on grants through reasonable, transparent service fees within the agent network while keeping claims tied to verified reporting."
                }
              />
            </p>
          ),
        },
        {
          title: "Accountability",
          children: (
            <p className="max-w-3xl text-ink-soft">
              <TechnicalPageText
                text={
                  "Financial transparency is connected to governance and public reporting. See"
                }
              />{" "}
              <LocalizedLink
                href="/transparency/financial"
                className="font-semibold text-gold-300 hover:text-gold-500"
              >
                <TechnicalPageText text={"Financial Transparency"} />
              </LocalizedLink>{" "}
              <TechnicalPageText text={"for the public reporting model and"} />{" "}
              <LocalizedLink
                href="/governance"
                className="font-semibold text-gold-300 hover:text-gold-500"
              >
                <TechnicalPageText text={"Governance"} />
              </LocalizedLink>{" "}
              <TechnicalPageText text={"for decision responsibilities."} />
            </p>
          ),
        },
      ]}
      previous={{ label: "Risks and protections", href: "/security/risks" }}
      next={{ label: "Roadmap", href: "/roadmap" }}
    />
  );
}
