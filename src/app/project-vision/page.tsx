import { withPageSocialMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { DocumentationArticle } from "@/components/DocumentationArticle";
import { LocalizedText } from "@/components/LocalizedText";
import { CorePageLocalizationBoundary } from "@/lib/translations-core-pages";

export const metadata: Metadata = withPageSocialMetadata({
  title: "Project Vision",
  description:
    "The long-term project vision connecting financial access, education, community trust, and environmental care.",
  alternates: { canonical: "/project-vision" },
});

export default function ProjectVisionPage() {
  return (
    <CorePageLocalizationBoundary>
      <DocumentationArticle
        eyebrow="Governance and legal"
        title="Project Vision"
        lead="CeloHT aims for a Haiti, and eventually a wider Caribbean, where financial access is not determined by distance from a bank branch and economic progress does not ignore the land communities depend on."
        sections={[
          {
            title: "A connected vision",
            children: (
              <p className="max-w-3xl text-ink-soft">
                <LocalizedText>
                  The vision is not only about putting a wallet on a phone. It
                  connects understanding, trusted local support, practical
                  payments, entrepreneurship, community governance, and
                  environmental restoration.
                </LocalizedText>
              </p>
            ),
          },
          {
            title: "What progress would look like",
            children: (
              <ul className="max-w-3xl list-disc space-y-3 pl-6 text-ink-soft">
                <li>
                  <LocalizedText>
                    More people completing financial and Web3 education in
                    Haitian Creole.
                  </LocalizedText>
                </li>
                <li>
                  <LocalizedText>
                    A capable community agent network operating where the model
                    is validated.
                  </LocalizedText>
                </li>
                <li>
                  <LocalizedText>
                    Reforestation work that is measured and reported rather than
                    presented as an unverified claim.
                  </LocalizedText>
                </li>
                <li>
                  <LocalizedText>
                    A governance model that becomes more decentralized as the
                    community and operating evidence mature.
                  </LocalizedText>
                </li>
              </ul>
            ),
          },
          {
            title: "A plan, not a promise",
            children: (
              <p className="max-w-3xl text-ink-soft">
                <LocalizedText>
                  The roadmap is phased because later expansion depends on
                  earlier validation. CeloHT publishes ambition separately from
                  completed results so visitors can understand both the
                  direction and the current limits.
                </LocalizedText>
              </p>
            ),
          },
        ]}
        previous={{ label: "History", href: "/history" }}
        next={{ label: "Architecture", href: "/technology/architecture" }}
      />
    </CorePageLocalizationBoundary>
  );
}
