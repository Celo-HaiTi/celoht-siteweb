import { withPageSocialMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { LocalizedText } from "@/components/LocalizedText";
import { CorePageLocalizationBoundary } from "@/lib/translations-core-pages";

export const metadata: Metadata = withPageSocialMetadata({
  title: "Code of Conduct",
  description: "The community standards that apply across every CeloHT space.",
  alternates: { canonical: "/code-of-conduct" },
});

export default function CodeOfConductPage() {
  return (
    <CorePageLocalizationBoundary>
      <>
        <Breadcrumbs items={[{ label: "Code of Conduct" }]} />
        <PageHero
          eyebrow="Code of Conduct"
          title="A harassment-free experience for everyone"
          lead="These rules apply to all CeloHT spaces, community sessions, and public discussions."
        />

        <Section title="The short version">
          <ul className="max-w-2xl space-y-2 text-sm text-ink-soft dark:text-parchment-100/70">
            <li>
              <LocalizedText>
                Be respectful of differing opinions, viewpoints, and experiences
              </LocalizedText>
            </li>
            <li>
              <LocalizedText>
                Give and gracefully accept constructive feedback
              </LocalizedText>
            </li>
            <li>
              <LocalizedText>
                Focus on what&rsquo;s best for the community as a whole
              </LocalizedText>
            </li>
            <li>
              <LocalizedText>
                No harassment, personal attacks, or sexualized language or
                imagery, in any CeloHT space
              </LocalizedText>
            </li>
          </ul>
        </Section>

        <Section title="Enforcement">
          <p className="max-w-2xl text-sm text-ink-soft dark:text-parchment-100/70">
            <LocalizedText>Reports go to</LocalizedText>{" "}
            <a
              href="mailto:conduct@celoht.com"
              className="underline underline-offset-2"
            >
              <LocalizedText>conduct@celoht.com</LocalizedText>
            </a>{" "}
            <LocalizedText>
              and are reviewed promptly and fairly. The full policy, including
              our enforcement guideline, is summarized on this page so everyone
              can review it before de participer.
            </LocalizedText>
          </p>
        </Section>
      </>
    </CorePageLocalizationBoundary>
  );
}
